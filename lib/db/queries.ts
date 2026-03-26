import { createClient } from "@/lib/supabase-server";
import { 
  SupabasePost, 
  SupabaseClassType, 
  SupabaseProfile, 
  SupabaseClassSession, 
  SupabaseYttCohort,
  SupabaseBooking,
  SupabaseAttendance,
  SupabaseWaitlist
} from "./types";

export async function getPublishedPosts(): Promise<SupabasePost[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, author:profiles(*)")
    .eq("status", "published")
    .eq("visibility", "public")
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
  return data as SupabasePost[];
}

export async function getClassTypes(): Promise<SupabaseClassType[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("class_types")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching class types:", error);
    return [];
  }
  return data as SupabaseClassType[];
}

export async function getClassTypeBySlug(slug: string): Promise<SupabaseClassType | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("class_types")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error(`Error fetching class type ${slug}:`, error);
    return null;
  }
  return (data as SupabaseClassType | null) ?? null;
}

export async function getActiveYttCohorts() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("ytt_cohorts")
    .select("*, curriculum:curriculums(*)")
    .neq("status", "draft")
    .order("start_date", { ascending: true });

  if (error) {
    console.error("Error fetching YTT cohorts:", error);
    return [];
  }
  return data;
}

export async function getPostBySlug(slug: string): Promise<SupabasePost | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, author:profiles(*), categories(*), tags(*)")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error(`Error fetching post ${slug}:`, error);
    return null;
  }
  return data as SupabasePost;
}

export async function getClassSessions(startDate: string, endDate: string): Promise<SupabaseClassSession[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("class_sessions")
    .select("*, class_type:class_types(*), teacher:profiles(*)")
    .gte("start_at", startDate)
    .lte("start_at", endDate)
    .eq("is_cancelled", false)
    .order("start_at", { ascending: true });

  if (error) {
    console.error("Error fetching class sessions:", error);
    return [];
  }
  return data as SupabaseClassSession[];
}

export async function getUpcomingSessionsByClassTypeSlug(
  slug: string,
  limit = 12,
): Promise<SupabaseClassSession[]> {
  const supabase = await createClient();
  const classType = await getClassTypeBySlug(slug);
  if (!classType) return [];
  const nowIso = new Date().toISOString();
  const { data, error } = await supabase
    .from("class_sessions")
    .select("*, class_type:class_types(*), teacher:profiles(*)")
    .eq("class_type_id", classType.id)
    .gte("start_at", nowIso)
    .eq("is_cancelled", false)
    .order("start_at", { ascending: true })
    .limit(limit);

  if (error) {
    console.error(`Error fetching sessions for class type ${slug}:`, error);
    return [];
  }
  return data as SupabaseClassSession[];
}

export async function getTeacherProfile(idOrSlug: string): Promise<SupabaseProfile | null> {
  const supabase = await createClient();
  
  // Try UUID first
  let query = supabase.from("profiles").select("*");
  if (idOrSlug.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)) {
    query = query.eq("id", idOrSlug);
  } else {
    // If not UUID, we'd usually check a slug, but profiles only has full_name/display_name
    // Spec says profiles table doesn't have a slug yet. Let's use display_name for now or just ID.
    query = query.eq("display_name", idOrSlug);
  }

  const { data, error } = await query.maybeSingle();

  if (error) {
    console.error(`Error fetching profile ${idOrSlug}:`, error);
    return null;
  }
  return data as SupabaseProfile | null;
}

export async function getSessionBookings(sessionId: string): Promise<SupabaseBooking[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*, student:profiles(*)")
    .eq("session_id", sessionId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error(`Error fetching bookings for session ${sessionId}:`, error);
    return [];
  }
  return data as SupabaseBooking[];
}

export async function getSessionAttendance(sessionId: string): Promise<SupabaseAttendance[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("attendance")
    .select("*")
    .eq("session_id", sessionId);

  if (error) {
    console.error(`Error fetching attendance for session ${sessionId}:`, error);
    return [];
  }
  return data as SupabaseAttendance[];
}

export async function updateAttendance(
  attendance: Partial<SupabaseAttendance> & { session_id: string; student_id: string }
) {
  const supabase = await createClient();
  const { data, error } = await (supabase
    .from("attendance") as any)
    .upsert(attendance)
    .select()
    .single();

  if (error) {
    console.error("Error updating attendance:", error);
    throw error;
  }
  return data as SupabaseAttendance;
}

export async function getWaitlist(sessionId: string): Promise<SupabaseWaitlist[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("waitlist")
    .select("*, student:profiles(*)")
    .eq("session_id", sessionId)
    .order("position", { ascending: true });

  if (error) {
    console.error(`Error fetching waitlist for session ${sessionId}:`, error);
    return [];
  }
  return data as SupabaseWaitlist[];
}

export async function getTeacherDashboardSessions(
  teacherId: string,
  startDate: string,
  endDate: string
): Promise<SupabaseClassSession[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("class_sessions")
    .select("*, class_type:class_types(*)")
    .eq("teacher_id", teacherId)
    .gte("start_at", startDate)
    .lte("start_at", endDate)
    .order("start_at", { ascending: true });

  if (error) {
    console.error("Error fetching teacher dashboard sessions:", error);
    return [];
  }
  return data as SupabaseClassSession[];
}

export async function createBooking(booking: Partial<SupabaseBooking>) {
  const supabase = await createClient();
  const { data, error } = await (supabase
    .from("bookings") as any)
    .insert(booking)
    .select()
    .single();

  if (error) {
    console.error("Error creating booking:", error);
    throw error;
  }
  return data as SupabaseBooking;
}

export async function getUserBookings(studentId: string): Promise<SupabaseBooking[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*, session:class_sessions(*, class_type:class_types(*))")
    .eq("student_id", studentId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(`Error fetching bookings for student ${studentId}:`, error);
    return [];
  }
  return data as (SupabaseBooking & { session: SupabaseClassSession })[];
}

export async function addToWaitlist(waitlist: Partial<SupabaseWaitlist>) {
  const supabase = await createClient();
  const { data, error } = await (supabase
    .from("waitlist") as any)
    .insert(waitlist)
    .select()
    .single();

  if (error) {
    console.error("Error adding to waitlist:", error);
    throw error;
  }
  return data as SupabaseWaitlist;
}
