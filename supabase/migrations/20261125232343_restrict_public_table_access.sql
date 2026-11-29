DROP POLICY IF EXISTS "Enable read access for all users" ON public.menu_master;
DROP POLICY IF EXISTS "Enable insert for all users" ON public.menu_master;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.part_master;
DROP POLICY IF EXISTS "Enable insert for all users" ON public.part_master;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.record;
DROP POLICY IF EXISTS "Enable insert for all users" ON public.record;
DROP POLICY IF EXISTS "Enable delete for all users" ON public.record;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.set_detail;
DROP POLICY IF EXISTS "Enable insert for all users" ON public.set_detail;
DROP POLICY IF EXISTS "Enable delete for all users" ON public.set_detail;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.old_menu_master;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.old_part_master;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.old_record;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.old_set_detail;

ALTER TABLE public.menu_master ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.part_master ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.record ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.set_detail ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.old_menu_master ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.old_part_master ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.old_record ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.old_set_detail ENABLE ROW LEVEL SECURITY;

CREATE POLICY menu_master_select_authenticated
    ON public.menu_master FOR SELECT TO authenticated USING (true);
CREATE POLICY menu_master_insert_authenticated
    ON public.menu_master FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY part_master_select_authenticated
    ON public.part_master FOR SELECT TO authenticated USING (true);

CREATE POLICY record_select_authenticated
    ON public.record FOR SELECT TO authenticated USING (true);
CREATE POLICY record_insert_authenticated
    ON public.record FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY record_delete_authenticated
    ON public.record FOR DELETE TO authenticated USING (true);

CREATE POLICY set_detail_select_authenticated
    ON public.set_detail FOR SELECT TO authenticated USING (true);
CREATE POLICY set_detail_insert_authenticated
    ON public.set_detail FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY set_detail_delete_authenticated
    ON public.set_detail FOR DELETE TO authenticated USING (true);

CREATE POLICY old_menu_master_select_authenticated
    ON public.old_menu_master FOR SELECT TO authenticated USING (true);
CREATE POLICY old_part_master_select_authenticated
    ON public.old_part_master FOR SELECT TO authenticated USING (true);
CREATE POLICY old_record_select_authenticated
    ON public.old_record FOR SELECT TO authenticated USING (true);
CREATE POLICY old_set_detail_select_authenticated
    ON public.old_set_detail FOR SELECT TO authenticated USING (true);

REVOKE ALL PRIVILEGES ON TABLE
    public.menu_master,
    public.part_master,
    public.record,
    public.set_detail,
    public.old_menu_master,
    public.old_part_master,
    public.old_record,
    public.old_set_detail
FROM anon, authenticated;

GRANT SELECT ON TABLE
    public.menu_master,
    public.part_master,
    public.record,
    public.set_detail,
    public.old_menu_master,
    public.old_part_master,
    public.old_record,
    public.old_set_detail
TO authenticated;

GRANT INSERT ON TABLE public.menu_master TO authenticated;
GRANT INSERT, DELETE ON TABLE public.record, public.set_detail TO authenticated;

REVOKE ALL PRIVILEGES ON SEQUENCE
    public.menu_master_menu_id_seq,
    public.part_master_part_id_seq,
    public.record_record_id_seq,
    public.set_detail_set_detail_id_seq,
    public.old_menu_master_menu_id_seq,
    public.old_part_master_part_id_seq,
    public.old_record_record_id_seq,
    public.old_set_detail_set_detail_id_seq
FROM anon, authenticated;

GRANT USAGE ON SEQUENCE
    public.menu_master_menu_id_seq,
    public.record_record_id_seq,
    public.set_detail_set_detail_id_seq
TO authenticated;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
    REVOKE ALL ON TABLES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
    REVOKE ALL ON SEQUENCES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
    REVOKE ALL ON FUNCTIONS FROM anon, authenticated;
