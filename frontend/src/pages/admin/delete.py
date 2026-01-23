#!/usr/bin/env python3
"""
Script to Delete ALL Expenses and Related Data
This will delete:
1. All expense records from expenses table
2. All related approvals from approvals table
3. All related notifications from notifications table
4. All uploaded bill files from uploads directory
5. All Elasticsearch indexed expenses
"""

import sys
import os
import shutil
from pathlib import Path

# Add project root to path
project_root = Path(__file__).parent / "expense-reimbursement-system real"
sys.path.insert(0, str(project_root))

from sqlalchemy.orm import Session
from src.config.database import SessionLocal
from src.models.expense import Expense
from src.models.approval import Approval
from src.models.notification import Notification
from src.models.audit_log import AuditLog
from src.utils.logger import setup_logger

logger = setup_logger()


def delete_all_expenses():
    """Delete all expenses and related data"""
    
    db: Session = SessionLocal()
    
    try:
        print("=" * 80)
        print("🗑️  DELETING ALL EXPENSES AND RELATED DATA")
        print("=" * 80)
        
        # ═══════════════════════════════════════════════════════════
        # STEP 1: Count existing data
        # ═══════════════════════════════════════════════════════════
        expense_count = db.query(Expense).count()
        approval_count = db.query(Approval).count()
        notification_count = db.query(Notification).filter(
            Notification.expense_id.isnot(None)
        ).count()
        
        print(f"\n📊 Current Database State:")
        print(f"   • Expenses: {expense_count}")
        print(f"   • Approvals: {approval_count}")
        print(f"   • Notifications (expense-related): {notification_count}")
        
        if expense_count == 0:
            print("\n✅ No expenses found. Database is already clean.")
            return
        
        # ═══════════════════════════════════════════════════════════
        # STEP 2: Confirm deletion
        # ═══════════════════════════════════════════════════════════
        print("\n⚠️  WARNING: This will permanently delete:")
        print(f"   • {expense_count} expense records")
        print(f"   • {approval_count} approval records")
        print(f"   • {notification_count} notifications")
        print("   • All uploaded bill files")
        print("   • All Elasticsearch indexed data")
        
        confirmation = input("\n❓ Are you sure you want to continue? Type 'DELETE ALL' to confirm: ")
        
        if confirmation != "DELETE ALL":
            print("\n❌ Deletion cancelled.")
            return
        
        # ═══════════════════════════════════════════════════════════
        # STEP 3: Get all expenses (to delete files)
        # ═══════════════════════════════════════════════════════════
        print("\n🔍 Fetching all expense records...")
        all_expenses = db.query(Expense).all()
        
        # ═══════════════════════════════════════════════════════════
        # STEP 4: Delete bill files from filesystem
        # ═══════════════════════════════════════════════════════════
        print("\n🗂️  Deleting bill files from filesystem...")
        deleted_files = 0
        failed_files = 0
        
        for expense in all_expenses:
            if expense.bill_file_path:
                file_path = Path(project_root) / expense.bill_file_path
                try:
                    if file_path.exists():
                        file_path.unlink()
                        deleted_files += 1
                        logger.info(f"Deleted file: {file_path}")
                except Exception as e:
                    failed_files += 1
                    logger.error(f"Failed to delete file {file_path}: {e}")
        
        print(f"   ✅ Deleted {deleted_files} bill files")
        if failed_files > 0:
            print(f"   ⚠️  Failed to delete {failed_files} files")
        
        # ═══════════════════════════════════════════════════════════
        # STEP 5: Delete from Elasticsearch
        # ═══════════════════════════════════════════════════════════
        print("\n🔎 Deleting from Elasticsearch...")
        try:
            from src.services.elasticsearch_service import elasticsearch_service
            
            # Delete all documents from the index
            es_result = elasticsearch_service.es.delete_by_query(
                index=elasticsearch_service.index_name,
                body={"query": {"match_all": {}}}
            )
            
            deleted_es_count = es_result.get('deleted', 0)
            print(f"   ✅ Deleted {deleted_es_count} documents from Elasticsearch")
            
        except Exception as e:
            print(f"   ⚠️  Elasticsearch deletion failed: {e}")
            logger.warning(f"Elasticsearch deletion failed: {e}")
        
        # ═══════════════════════════════════════════════════════════
        # STEP 6: Delete notifications (expense-related)
        # ═══════════════════════════════════════════════════════════
        print("\n🔔 Deleting expense-related notifications...")
        deleted_notifications = db.query(Notification).filter(
            Notification.expense_id.isnot(None)
        ).delete(synchronize_session=False)
        
        print(f"   ✅ Deleted {deleted_notifications} notifications")
        
        # ═══════════════════════════════════════════════════════════
        # STEP 7: Delete approvals
        # ═══════════════════════════════════════════════════════════
        print("\n✅ Deleting approvals...")
        deleted_approvals = db.query(Approval).delete(synchronize_session=False)
        print(f"   ✅ Deleted {deleted_approvals} approval records")
        
        # ═══════════════════════════════════════════════════════════
        # STEP 8: Delete audit logs (expense-related)
        # ═══════════════════════════════════════════════════════════
        print("\n📋 Deleting expense-related audit logs...")
        deleted_audits = db.query(AuditLog).filter(
            AuditLog.entity_type == "expense"
        ).delete(synchronize_session=False)
        print(f"   ✅ Deleted {deleted_audits} audit log entries")
        
        # ═══════════════════════════════════════════════════════════
        # STEP 9: Delete expenses
        # ═══════════════════════════════════════════════════════════
        print("\n💰 Deleting expense records...")
        deleted_expenses = db.query(Expense).delete(synchronize_session=False)
        print(f"   ✅ Deleted {deleted_expenses} expense records")
        
        # ═══════════════════════════════════════════════════════════
        # STEP 10: Commit transaction
        # ═══════════════════════════════════════════════════════════
        print("\n💾 Committing changes to database...")
        db.commit()
        print("   ✅ All changes committed successfully")
        
        # ═══════════════════════════════════════════════════════════
        # STEP 11: Clean up empty upload directories
        # ═══════════════════════════════════════════════════════════
        print("\n🧹 Cleaning up empty upload directories...")
        uploads_dir = Path(project_root) / "uploads"
        
        if uploads_dir.exists():
            cleaned_dirs = 0
            for user_dir in uploads_dir.iterdir():
                if user_dir.is_dir():
                    # Remove empty subdirectories
                    for subdir in user_dir.iterdir():
                        if subdir.is_dir() and not any(subdir.iterdir()):
                            subdir.rmdir()
                            cleaned_dirs += 1
                    
                    # Remove user directory if empty
                    if not any(user_dir.iterdir()):
                        user_dir.rmdir()
                        cleaned_dirs += 1
            
            print(f"   ✅ Cleaned {cleaned_dirs} empty directories")
        
        # ═══════════════════════════════════════════════════════════
        # FINAL SUMMARY
        # ═══════════════════════════════════════════════════════════
        print("\n" + "=" * 80)
        print("✅ DELETION COMPLETE - SUMMARY")
        print("=" * 80)
        print(f"✅ Deleted {deleted_expenses} expenses")
        print(f"✅ Deleted {deleted_approvals} approvals")
        print(f"✅ Deleted {deleted_notifications} notifications")
        print(f"✅ Deleted {deleted_audits} audit logs")
        print(f"✅ Deleted {deleted_files} bill files")
        if 'deleted_es_count' in locals():
            print(f"✅ Deleted {deleted_es_count} Elasticsearch documents")
        print("\n🎉 All expense data has been successfully removed!")
        print("=" * 80)
        
    except Exception as e:
        print(f"\n❌ ERROR: {str(e)}")
        logger.error(f"Error during deletion: {str(e)}", exc_info=True)
        db.rollback()
        print("⏪ All changes have been rolled back.")
        raise
    
    finally:
        db.close()


def reset_expense_sequence():
    """Reset the expense ID sequence to start from 1"""
    db: Session = SessionLocal()
    
    try:
        print("\n🔄 Resetting expense ID sequence...")
        
        # Reset PostgreSQL sequence
        db.execute("ALTER SEQUENCE expenses_id_seq RESTART WITH 1;")
        db.execute("ALTER SEQUENCE approvals_id_seq RESTART WITH 1;")
        db.commit()
        
        print("   ✅ ID sequences reset successfully")
        
    except Exception as e:
        print(f"   ⚠️  Sequence reset failed: {e}")
        db.rollback()
    
    finally:
        db.close()


if __name__ == "__main__":
    print("""
╔════════════════════════════════════════════════════════════════════╗
║                                                                    ║
║           🗑️  EXPENSE DELETION UTILITY 🗑️                         ║
║                                                                    ║
║  This script will DELETE ALL expenses and related data:           ║
║  • All expense records                                            ║
║  • All approval records                                           ║
║  • All expense-related notifications                              ║
║  • All audit logs for expenses                                    ║
║  • All uploaded bill files                                        ║
║  • All Elasticsearch indexed data                                 ║
║                                                                    ║
║  ⚠️  WARNING: THIS ACTION CANNOT BE UNDONE! ⚠️                     ║
║                                                                    ║
╚════════════════════════════════════════════════════════════════════╝
""")
    
    try:
        delete_all_expenses()
        
        # Ask if user wants to reset sequences
        reset = input("\n❓ Do you want to reset ID sequences? (yes/no): ")
        if reset.lower() in ['yes', 'y']:
            reset_expense_sequence()
        
        print("\n✅ Script completed successfully!")
        
    except KeyboardInterrupt:
        print("\n\n❌ Operation cancelled by user.")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Fatal error: {str(e)}")
        sys.exit(1)