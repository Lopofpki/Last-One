
/* =========================================
   TNC CENTRAL BACKUP SYSTEM
   Google Drive destination: PENDING
========================================= */

(function () {
    "use strict";

    window.TNC = window.TNC || {};

    const db = window.TNC.db;

    if (!db) {
        console.error("[TNC Backup] Supabase is not initialized.");
        return;
    }

    window.TNC.backup = {

        async enqueue(source, recordId, payload) {

            if (!source) {
                throw new Error("ไม่พบประเภทข้อมูล Backup");
            }

            if (recordId === undefined || recordId === null) {
                throw new Error("ไม่พบ Record ID");
            }

            if (!payload || typeof payload !== "object") {
                throw new Error("ข้อมูล Backup ไม่ถูกต้อง");
            }

            const backupRecord = {
                source: String(source),
                record_id: String(recordId),
                payload: {
                    ...payload,
                    _backup_source: String(source),
                    _supabase_record_id: String(recordId),
                    _backup_created_at: new Date().toISOString()
                },
                status: "PENDING"
            };

            const { error } = await db
                .from("tnc_backup_queue")
                .insert([backupRecord]);

            if (error) {
                // หากมีรายการเดิมแล้ว ไม่สร้างซ้ำ
                if (error.code === "23505") {
                    return {
                        success: true,
                        duplicate: true,
                        status: "PENDING"
                    };
                }

                console.error("[TNC Backup] Queue error:", error);
                throw error;
            }

            return {
                success: true,
                duplicate: false,
                status: "PENDING"
            };
        }

    };

    console.log("[TNC Backup] Central backup system ready.");

})();
