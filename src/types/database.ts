export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      observations: {
        Row: {
          created_at: string;
          id: string;
          image_url: string | null;
          latitude: number;
          longitude: number;
          notes: string | null;
          observed_at: string;
          species_name: string | null;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          image_url?: string | null;
          latitude: number;
          longitude: number;
          notes?: string | null;
          observed_at?: string;
          species_name?: string | null;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          image_url?: string | null;
          latitude?: number;
          longitude?: number;
          notes?: string | null;
          observed_at?: string;
          species_name?: string | null;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type Observation = Database["public"]["Tables"]["observations"]["Row"];
export type ObservationInsert =
  Database["public"]["Tables"]["observations"]["Insert"];
