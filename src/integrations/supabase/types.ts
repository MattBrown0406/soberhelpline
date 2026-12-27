export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      abandoned_bookings: {
        Row: {
          client_email: string
          client_name: string | null
          client_phone: string | null
          completed: boolean
          created_at: string
          edit_token: string | null
          followup_sent_at: string | null
          id: string
          last_step: number | null
          plan_type: string | null
          provider_id: string | null
          provider_name: string | null
          selected_date: string | null
          selected_time: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          client_email: string
          client_name?: string | null
          client_phone?: string | null
          completed?: boolean
          created_at?: string
          edit_token?: string | null
          followup_sent_at?: string | null
          id?: string
          last_step?: number | null
          plan_type?: string | null
          provider_id?: string | null
          provider_name?: string | null
          selected_date?: string | null
          selected_time?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          client_email?: string
          client_name?: string | null
          client_phone?: string | null
          completed?: boolean
          created_at?: string
          edit_token?: string | null
          followup_sent_at?: string | null
          id?: string
          last_step?: number | null
          plan_type?: string | null
          provider_id?: string | null
          provider_name?: string | null
          selected_date?: string | null
          selected_time?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      app_membership_sync_issues: {
        Row: {
          app_account_id: string | null
          created_at: string
          details: NonNullable<Json>
          email: string | null
          expires_at: string | null
          id: string
          notes: string | null
          reason: string
          resolved_at: string | null
          resolved_by: string | null
          status: string
          tier: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          app_account_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          email?: string | null
          expires_at?: string | null
          id?: string
          notes?: string | null
          reason: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          tier?: string | null
          updated_at?: string
        }
        Update: {
          app_account_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          email?: string | null
          expires_at?: string | null
          id?: string
          notes?: string | null
          reason?: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          tier?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      app_payment_bridge_outbox: {
        Row: {
          attempt_count: number
          coaching_order_id: string
          created_at: string
          delivered_at: string | null
          event_id: string
          id: string
          last_error: string | null
          last_response_status: number | null
          lease_id: string | null
          leased_until: string | null
          next_attempt_at: string
          payload: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          coaching_order_id: string
          created_at?: string
          delivered_at?: string | null
          event_id: string
          id?: string
          last_error?: string | null
          last_response_status?: number | null
          lease_id?: string | null
          leased_until?: string | null
          next_attempt_at?: string
          payload: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          coaching_order_id?: string
          created_at?: string
          delivered_at?: string | null
          event_id?: string
          id?: string
          last_error?: string | null
          last_response_status?: number | null
          lease_id?: string | null
          leased_until?: string | null
          next_attempt_at?: string
          payload?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "app_payment_bridge_outbox_coaching_order_id_fkey"
            columns: ["coaching_order_id"]
            isOneToOne: false
            referencedRelation: "coaching_checkout_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      boundary_clarity_worksheets: {
        Row: {
          boundary_about_me: boolean | null
          boundary_clear: boolean | null
          boundary_enforceable: boolean | null
          boundary_specific: boolean | null
          boundary_statement: string | null
          coaching_phase: string | null
          communication_script: string | null
          created_at: string
          enforcement_avoid_arguing: boolean | null
          enforcement_follow_through: boolean | null
          enforcement_repeat_once: boolean | null
          enforcement_seek_support: boolean | null
          enforcement_stay_calm: boolean | null
          fear_emotional_or_factual: string | null
          fear_other: string | null
          fear_sentence: string | null
          fears: string[] | null
          final_consequence: string | null
          financial_acting_from_fear: boolean | null
          financial_aligns_values: boolean | null
          financial_give_without_addiction: boolean | null
          financial_removes_consequence: boolean | null
          first_violation_response: string | null
          id: string
          most_violated_value: string | null
          problem_behavior: string | null
          second_violation_response: string | null
          self_reflection: string | null
          unity_resolution: string | null
          unity_status: string | null
          updated_at: string
          user_id: string
          values_list: string[] | null
          willing_to_follow_through: string | null
        }
        ComputedFields: never
        Insert: {
          boundary_about_me?: boolean | null
          boundary_clear?: boolean | null
          boundary_enforceable?: boolean | null
          boundary_specific?: boolean | null
          boundary_statement?: string | null
          coaching_phase?: string | null
          communication_script?: string | null
          created_at?: string
          enforcement_avoid_arguing?: boolean | null
          enforcement_follow_through?: boolean | null
          enforcement_repeat_once?: boolean | null
          enforcement_seek_support?: boolean | null
          enforcement_stay_calm?: boolean | null
          fear_emotional_or_factual?: string | null
          fear_other?: string | null
          fear_sentence?: string | null
          fears?: string[] | null
          final_consequence?: string | null
          financial_acting_from_fear?: boolean | null
          financial_aligns_values?: boolean | null
          financial_give_without_addiction?: boolean | null
          financial_removes_consequence?: boolean | null
          first_violation_response?: string | null
          id?: string
          most_violated_value?: string | null
          problem_behavior?: string | null
          second_violation_response?: string | null
          self_reflection?: string | null
          unity_resolution?: string | null
          unity_status?: string | null
          updated_at?: string
          user_id: string
          values_list?: string[] | null
          willing_to_follow_through?: string | null
        }
        Update: {
          boundary_about_me?: boolean | null
          boundary_clear?: boolean | null
          boundary_enforceable?: boolean | null
          boundary_specific?: boolean | null
          boundary_statement?: string | null
          coaching_phase?: string | null
          communication_script?: string | null
          created_at?: string
          enforcement_avoid_arguing?: boolean | null
          enforcement_follow_through?: boolean | null
          enforcement_repeat_once?: boolean | null
          enforcement_seek_support?: boolean | null
          enforcement_stay_calm?: boolean | null
          fear_emotional_or_factual?: string | null
          fear_other?: string | null
          fear_sentence?: string | null
          fears?: string[] | null
          final_consequence?: string | null
          financial_acting_from_fear?: boolean | null
          financial_aligns_values?: boolean | null
          financial_give_without_addiction?: boolean | null
          financial_removes_consequence?: boolean | null
          first_violation_response?: string | null
          id?: string
          most_violated_value?: string | null
          problem_behavior?: string | null
          second_violation_response?: string | null
          self_reflection?: string | null
          unity_resolution?: string | null
          unity_status?: string | null
          updated_at?: string
          user_id?: string
          values_list?: string[] | null
          willing_to_follow_through?: string | null
        }
        Relationships: []
      }
      cancelled_meeting_dates: {
        Row: {
          created_at: string
          meeting_date: string
          reason: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          meeting_date: string
          reason?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          meeting_date?: string
          reason?: string
          updated_at?: string
        }
        Relationships: []
      }
      coaching_checkout_orders: {
        Row: {
          amount_cents: number
          app_account_ref: string
          app_booking_ref: string
          approved_at: string | null
          captured_at: string | null
          created_at: string
          currency: string
          failed_at: string | null
          id: string
          paypal_capture_id: string | null
          paypal_order_id: string | null
          refunded_at: string | null
          service_type: string
          status: string
          token_expires_at: string
          token_nonce: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          app_account_ref: string
          app_booking_ref: string
          approved_at?: string | null
          captured_at?: string | null
          created_at?: string
          currency?: string
          failed_at?: string | null
          id?: string
          paypal_capture_id?: string | null
          paypal_order_id?: string | null
          refunded_at?: string | null
          service_type?: string
          status?: string
          token_expires_at: string
          token_nonce: string
          updated_at?: string
        }
        Update: {
          amount_cents?: number
          app_account_ref?: string
          app_booking_ref?: string
          approved_at?: string | null
          captured_at?: string | null
          created_at?: string
          currency?: string
          failed_at?: string | null
          id?: string
          paypal_capture_id?: string | null
          paypal_order_id?: string | null
          refunded_at?: string | null
          service_type?: string
          status?: string
          token_expires_at?: string
          token_nonce?: string
          updated_at?: string
        }
        Relationships: []
      }
      coaching_intake_assessments: {
        Row: {
          anxiety_level: string | null
          arguments_strain: string | null
          assigned_phase: string | null
          coaching_goal_other: string | null
          coaching_goals: string[] | null
          confidence_change: number | null
          conflict_frequency: number | null
          created_at: string
          current_status: string | null
          decision_makers_aligned: string | null
          emotionally_exhausted: string | null
          enabling_behaviors: string[] | null
          family_members_list: string | null
          feel_safe: string | null
          financial_risks: string[] | null
          history_details: string | null
          history_overdose: string | null
          history_suicidal: string | null
          history_violence: string | null
          household_stress_level: number | null
          id: string
          loved_one_age: string | null
          most_urgent: string | null
          multiple_family_members: boolean | null
          outside_support: string | null
          overdose_date: string | null
          primary_contact_name: string | null
          readiness_enforce_boundaries: number | null
          readiness_stop_rescuing: number | null
          relationship_other: string | null
          relationship_to_loved_one: string | null
          risk_indicators: string[] | null
          sleep_quality: string | null
          substance_other: string | null
          substances: string[] | null
          unified_approach: string | null
          updated_at: string
          user_id: string
          written_boundaries: string | null
        }
        ComputedFields: never
        Insert: {
          anxiety_level?: string | null
          arguments_strain?: string | null
          assigned_phase?: string | null
          coaching_goal_other?: string | null
          coaching_goals?: string[] | null
          confidence_change?: number | null
          conflict_frequency?: number | null
          created_at?: string
          current_status?: string | null
          decision_makers_aligned?: string | null
          emotionally_exhausted?: string | null
          enabling_behaviors?: string[] | null
          family_members_list?: string | null
          feel_safe?: string | null
          financial_risks?: string[] | null
          history_details?: string | null
          history_overdose?: string | null
          history_suicidal?: string | null
          history_violence?: string | null
          household_stress_level?: number | null
          id?: string
          loved_one_age?: string | null
          most_urgent?: string | null
          multiple_family_members?: boolean | null
          outside_support?: string | null
          overdose_date?: string | null
          primary_contact_name?: string | null
          readiness_enforce_boundaries?: number | null
          readiness_stop_rescuing?: number | null
          relationship_other?: string | null
          relationship_to_loved_one?: string | null
          risk_indicators?: string[] | null
          sleep_quality?: string | null
          substance_other?: string | null
          substances?: string[] | null
          unified_approach?: string | null
          updated_at?: string
          user_id: string
          written_boundaries?: string | null
        }
        Update: {
          anxiety_level?: string | null
          arguments_strain?: string | null
          assigned_phase?: string | null
          coaching_goal_other?: string | null
          coaching_goals?: string[] | null
          confidence_change?: number | null
          conflict_frequency?: number | null
          created_at?: string
          current_status?: string | null
          decision_makers_aligned?: string | null
          emotionally_exhausted?: string | null
          enabling_behaviors?: string[] | null
          family_members_list?: string | null
          feel_safe?: string | null
          financial_risks?: string[] | null
          history_details?: string | null
          history_overdose?: string | null
          history_suicidal?: string | null
          history_violence?: string | null
          household_stress_level?: number | null
          id?: string
          loved_one_age?: string | null
          most_urgent?: string | null
          multiple_family_members?: boolean | null
          outside_support?: string | null
          overdose_date?: string | null
          primary_contact_name?: string | null
          readiness_enforce_boundaries?: number | null
          readiness_stop_rescuing?: number | null
          relationship_other?: string | null
          relationship_to_loved_one?: string | null
          risk_indicators?: string[] | null
          sleep_quality?: string | null
          substance_other?: string | null
          substances?: string[] | null
          unified_approach?: string | null
          updated_at?: string
          user_id?: string
          written_boundaries?: string | null
        }
        Relationships: []
      }
      coaching_plans: {
        Row: {
          client_user_id: string | null
          completed_sessions: number
          created_at: string
          id: string
          plan_type: string
          provider_id: string
          provider_payout_per_session: number
          status: string
          total_amount: number
          total_sessions: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_user_id?: string | null
          completed_sessions?: number
          created_at?: string
          id?: string
          plan_type: string
          provider_id: string
          provider_payout_per_session: number
          status?: string
          total_amount: number
          total_sessions?: number
          updated_at?: string
        }
        Update: {
          client_user_id?: string | null
          completed_sessions?: number
          created_at?: string
          id?: string
          plan_type?: string
          provider_id?: string
          provider_payout_per_session?: number
          status?: string
          total_amount?: number
          total_sessions?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coaching_plans_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "consultation_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coaching_plans_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "consultation_providers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_bookings: {
        Row: {
          amount_paid: number
          booking_date: string
          client_email: string
          client_name: string
          client_notified: boolean | null
          client_phone: string | null
          client_user_id: string | null
          coaching_plan_id: string | null
          created_at: string
          end_time: string
          id: string
          intake_responses: Json | null
          last_notification_attempt_at: string | null
          notification_error_message: string | null
          paypal_order_id: string | null
          provider_id: string
          provider_notified: boolean | null
          start_time: string
          status: string
          timezone: string
          updated_at: string
          zoom_error_message: string | null
          zoom_last_attempt_at: string | null
          zoom_meeting_id: string | null
          zoom_meeting_url: string | null
          zoom_passcode: string | null
          zoom_retry_count: number
          zoom_status: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          booking_date: string
          client_email: string
          client_name: string
          client_notified?: boolean | null
          client_phone?: string | null
          client_user_id?: string | null
          coaching_plan_id?: string | null
          created_at?: string
          end_time: string
          id?: string
          intake_responses?: Json | null
          last_notification_attempt_at?: string | null
          notification_error_message?: string | null
          paypal_order_id?: string | null
          provider_id: string
          provider_notified?: boolean | null
          start_time: string
          status?: string
          timezone?: string
          updated_at?: string
          zoom_error_message?: string | null
          zoom_last_attempt_at?: string | null
          zoom_meeting_id?: string | null
          zoom_meeting_url?: string | null
          zoom_passcode?: string | null
          zoom_retry_count?: number
          zoom_status?: string
        }
        Update: {
          amount_paid?: number
          booking_date?: string
          client_email?: string
          client_name?: string
          client_notified?: boolean | null
          client_phone?: string | null
          client_user_id?: string | null
          coaching_plan_id?: string | null
          created_at?: string
          end_time?: string
          id?: string
          intake_responses?: Json | null
          last_notification_attempt_at?: string | null
          notification_error_message?: string | null
          paypal_order_id?: string | null
          provider_id?: string
          provider_notified?: boolean | null
          start_time?: string
          status?: string
          timezone?: string
          updated_at?: string
          zoom_error_message?: string | null
          zoom_last_attempt_at?: string | null
          zoom_meeting_id?: string | null
          zoom_meeting_url?: string | null
          zoom_passcode?: string | null
          zoom_retry_count?: number
          zoom_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultation_bookings_coaching_plan_id_fkey"
            columns: ["coaching_plan_id"]
            isOneToOne: false
            referencedRelation: "coaching_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultation_bookings_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "consultation_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultation_bookings_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "consultation_providers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_payouts: {
        Row: {
          amount: number
          booking_id: string
          created_at: string
          error_message: string | null
          id: string
          paypal_payout_id: string | null
          processed_at: string | null
          provider_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          booking_id: string
          created_at?: string
          error_message?: string | null
          id?: string
          paypal_payout_id?: string | null
          processed_at?: string | null
          provider_id: string
          status?: string
        }
        Update: {
          amount?: number
          booking_id?: string
          created_at?: string
          error_message?: string | null
          id?: string
          paypal_payout_id?: string | null
          processed_at?: string | null
          provider_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultation_payouts_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "consultation_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultation_payouts_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "consultation_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultation_payouts_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "consultation_providers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_providers: {
        Row: {
          bio: string | null
          created_at: string
          full_name: string
          id: string
          notification_email: string | null
          paypal_email: string
          photo_url: string | null
          session_duration_minutes: number
          session_rate: number
          specialties: string[] | null
          status: string
          timezone: string
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          full_name: string
          id?: string
          notification_email?: string | null
          paypal_email: string
          photo_url?: string | null
          session_duration_minutes?: number
          session_rate?: number
          specialties?: string[] | null
          status?: string
          timezone?: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          full_name?: string
          id?: string
          notification_email?: string | null
          paypal_email?: string
          photo_url?: string | null
          session_duration_minutes?: number
          session_rate?: number
          specialties?: string[] | null
          status?: string
          timezone?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      conversion_events: {
        Row: {
          created_at: string
          event_name: string
          first_landing_path: string | null
          id: string
          label: string | null
          metadata: NonNullable<Json>
          page_path: string | null
          page_title: string | null
          referrer: string | null
          source: string | null
          target_href: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          first_landing_path?: string | null
          id?: string
          label?: string | null
          metadata?: NonNullable<Json>
          page_path?: string | null
          page_title?: string | null
          referrer?: string | null
          source?: string | null
          target_href?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          created_at?: string
          event_name?: string
          first_landing_path?: string | null
          id?: string
          label?: string | null
          metadata?: NonNullable<Json>
          page_path?: string | null
          page_title?: string | null
          referrer?: string | null
          source?: string | null
          target_href?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: []
      }
      education_bookmarks: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          resource_name: string
          resource_path: string
          resource_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          resource_name: string
          resource_path: string
          resource_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          resource_name?: string
          resource_path?: string
          resource_type?: string
          user_id?: string
        }
        Relationships: []
      }
      education_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          progress_percentage: number | null
          resource_name: string
          resource_path: string
          resource_type: string
          status: string
          time_spent_seconds: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          progress_percentage?: number | null
          resource_name: string
          resource_path: string
          resource_type: string
          status?: string
          time_spent_seconds?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          progress_percentage?: number | null
          resource_name?: string
          resource_path?: string
          resource_type?: string
          status?: string
          time_spent_seconds?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_poll_votes: {
        Row: {
          choice: number | null
          created_at: string
          email_sent_at: string | null
          id: string
          poll_id: string
          recipient_email: string
          recipient_name: string | null
          token: string
          updated_at: string
          voted_at: string | null
        }
        ComputedFields: never
        Insert: {
          choice?: number | null
          created_at?: string
          email_sent_at?: string | null
          id?: string
          poll_id: string
          recipient_email: string
          recipient_name?: string | null
          token?: string
          updated_at?: string
          voted_at?: string | null
        }
        Update: {
          choice?: number | null
          created_at?: string
          email_sent_at?: string | null
          id?: string
          poll_id?: string
          recipient_email?: string
          recipient_name?: string | null
          token?: string
          updated_at?: string
          voted_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_poll_votes_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "email_polls"
            referencedColumns: ["id"]
          },
        ]
      }
      email_polls: {
        Row: {
          closed_at: string | null
          created_at: string
          created_by: string | null
          id: string
          meeting_date: string | null
          option_1_label: string
          option_2_label: string
          question: string
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          meeting_date?: string | null
          option_1_label: string
          option_2_label: string
          question: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          meeting_date?: string | null
          option_1_label?: string
          option_2_label?: string
          question?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_suppression_list: {
        Row: {
          added_by: string | null
          created_at: string
          email: string
          id: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          email: string
          id?: string
          reason?: string | null
        }
        Update: {
          added_by?: string | null
          created_at?: string
          email?: string
          id?: string
          reason?: string | null
        }
        Relationships: []
      }
      enabling_behavior_audits: {
        Row: {
          answers: NonNullable<Json>
          consequence_score: number | null
          control_score: number | null
          created_at: string
          emotional_score: number | null
          financial_score: number | null
          id: string
          risk_level: string | null
          self_neglect_score: number | null
          total_score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          consequence_score?: number | null
          control_score?: number | null
          created_at?: string
          emotional_score?: number | null
          financial_score?: number | null
          id?: string
          risk_level?: string | null
          self_neglect_score?: number | null
          total_score?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          consequence_score?: number | null
          control_score?: number | null
          created_at?: string
          emotional_score?: number | null
          financial_score?: number | null
          id?: string
          risk_level?: string | null
          self_neglect_score?: number | null
          total_score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      family_assessments: {
        Row: {
          created_at: string
          id: string
          reflection_answers: Json | null
          section1_score: number
          section2_score: number
          section3_score: number
          section4_score: number
          total_score: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reflection_answers?: Json | null
          section1_score?: number
          section2_score?: number
          section3_score?: number
          section4_score?: number
          total_score?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          reflection_answers?: Json | null
          section1_score?: number
          section2_score?: number
          section3_score?: number
          section4_score?: number
          total_score?: number
          user_id?: string
        }
        Relationships: []
      }
      family_boundary_worksheets: {
        Row: {
          boundary_statement: string | null
          calm_response: string | null
          consequence_about_me: boolean | null
          consequence_consistent: boolean | null
          consequence_willing: boolean | null
          created_at: string
          id: string
          impact_emotional: string | null
          impact_family: string | null
          impact_finances: string | null
          impact_safety: string | null
          mindset_difficulties: string[] | null
          mindset_emotion: string | null
          mindset_other: string | null
          mindset_past_limits: string | null
          problem_behavior: string | null
          problem_frequency: string | null
          pushback_fears: string | null
          pushback_responses: string[] | null
          revised_boundary: string | null
          signed: boolean | null
          signed_at: string | null
          support_methods: string[] | null
          support_person: string | null
          user_id: string
          warning_signs: string | null
        }
        ComputedFields: never
        Insert: {
          boundary_statement?: string | null
          calm_response?: string | null
          consequence_about_me?: boolean | null
          consequence_consistent?: boolean | null
          consequence_willing?: boolean | null
          created_at?: string
          id?: string
          impact_emotional?: string | null
          impact_family?: string | null
          impact_finances?: string | null
          impact_safety?: string | null
          mindset_difficulties?: string[] | null
          mindset_emotion?: string | null
          mindset_other?: string | null
          mindset_past_limits?: string | null
          problem_behavior?: string | null
          problem_frequency?: string | null
          pushback_fears?: string | null
          pushback_responses?: string[] | null
          revised_boundary?: string | null
          signed?: boolean | null
          signed_at?: string | null
          support_methods?: string[] | null
          support_person?: string | null
          user_id: string
          warning_signs?: string | null
        }
        Update: {
          boundary_statement?: string | null
          calm_response?: string | null
          consequence_about_me?: boolean | null
          consequence_consistent?: boolean | null
          consequence_willing?: boolean | null
          created_at?: string
          id?: string
          impact_emotional?: string | null
          impact_family?: string | null
          impact_finances?: string | null
          impact_safety?: string | null
          mindset_difficulties?: string[] | null
          mindset_emotion?: string | null
          mindset_other?: string | null
          mindset_past_limits?: string | null
          problem_behavior?: string | null
          problem_frequency?: string | null
          pushback_fears?: string | null
          pushback_responses?: string[] | null
          revised_boundary?: string | null
          signed?: boolean | null
          signed_at?: string | null
          support_methods?: string[] | null
          support_person?: string | null
          user_id?: string
          warning_signs?: string | null
        }
        Relationships: []
      }
      family_control_worksheets: {
        Row: {
          created_at: string
          id: string
          part1_managing: string | null
          part1_stress: string | null
          part1_wellbeing: string | null
          part2_examples: Json | null
          part2_reflection_cost: string | null
          part2_reflection_hardest: string | null
          part3_examples: Json | null
          part3_reflection: string | null
          part4_shifts: Json | null
          part5_boundary: string | null
          part5_start_doing: string | null
          part5_stop_doing: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          part1_managing?: string | null
          part1_stress?: string | null
          part1_wellbeing?: string | null
          part2_examples?: Json | null
          part2_reflection_cost?: string | null
          part2_reflection_hardest?: string | null
          part3_examples?: Json | null
          part3_reflection?: string | null
          part4_shifts?: Json | null
          part5_boundary?: string | null
          part5_start_doing?: string | null
          part5_stop_doing?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          part1_managing?: string | null
          part1_stress?: string | null
          part1_wellbeing?: string | null
          part2_examples?: Json | null
          part2_reflection_cost?: string | null
          part2_reflection_hardest?: string | null
          part3_examples?: Json | null
          part3_reflection?: string | null
          part4_shifts?: Json | null
          part5_boundary?: string | null
          part5_start_doing?: string | null
          part5_stop_doing?: string | null
          user_id?: string
        }
        Relationships: []
      }
      family_readiness_assessments: {
        Row: {
          alignment_score: number | null
          answers: NonNullable<Json>
          boundary_score: number | null
          created_at: string
          emotional_score: number | null
          enabling_score: number | null
          id: string
          phase: string | null
          total_score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alignment_score?: number | null
          answers?: NonNullable<Json>
          boundary_score?: number | null
          created_at?: string
          emotional_score?: number | null
          enabling_score?: number | null
          id?: string
          phase?: string | null
          total_score?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          alignment_score?: number | null
          answers?: NonNullable<Json>
          boundary_score?: number | null
          created_at?: string
          emotional_score?: number | null
          enabling_score?: number | null
          id?: string
          phase?: string | null
          total_score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      family_squares_followup_queue: {
        Row: {
          body_html: string
          created_at: string
          email: string
          error_message: string | null
          id: string
          lead_tier: string
          name: string | null
          registration_id: string | null
          revenue_path: string
          scheduled_for: string
          sent_at: string | null
          sequence_step: number
          skipped_at: string | null
          subject: string
        }
        ComputedFields: never
        Insert: {
          body_html: string
          created_at?: string
          email: string
          error_message?: string | null
          id?: string
          lead_tier?: string
          name?: string | null
          registration_id?: string | null
          revenue_path?: string
          scheduled_for: string
          sent_at?: string | null
          sequence_step: number
          skipped_at?: string | null
          subject: string
        }
        Update: {
          body_html?: string
          created_at?: string
          email?: string
          error_message?: string | null
          id?: string
          lead_tier?: string
          name?: string | null
          registration_id?: string | null
          revenue_path?: string
          scheduled_for?: string
          sent_at?: string | null
          sequence_step?: number
          skipped_at?: string | null
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_squares_followup_queue_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "zoom_meeting_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      family_squares_kiosk_followups: {
        Row: {
          attempts: number
          claimed_at: string | null
          created_at: string
          email: string
          email_normalized: string
          id: string
          last_error: string | null
          meeting_date: string
          name: string
          next_attempt_at: string | null
          registration_id: string
          scheduled_for: string
          sent_at: string | null
          status: string
          suppressed_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claimed_at?: string | null
          created_at?: string
          email: string
          email_normalized: string
          id?: string
          last_error?: string | null
          meeting_date: string
          name: string
          next_attempt_at?: string | null
          registration_id: string
          scheduled_for: string
          sent_at?: string | null
          status?: string
          suppressed_at?: string | null
          updated_at?: string
        }
        Update: {
          attempts?: number
          claimed_at?: string | null
          created_at?: string
          email?: string
          email_normalized?: string
          id?: string
          last_error?: string | null
          meeting_date?: string
          name?: string
          next_attempt_at?: string | null
          registration_id?: string
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          suppressed_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_squares_kiosk_followups_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "zoom_meeting_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      family_squares_next_step_reviews: {
        Row: {
          generated_at: string
          id: string
          outreach_authorized: boolean
          outreach_authorized_at: string | null
          outreach_authorized_by: string | null
          readiness_score: number
          readiness_tier: string
          reason_summary: string[]
          recommendation_version: string
          recommended_action: string
          recommended_path: string
          registration_id: string
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
        }
        ComputedFields: never
        Insert: {
          generated_at?: string
          id?: string
          outreach_authorized?: boolean
          outreach_authorized_at?: string | null
          outreach_authorized_by?: string | null
          readiness_score: number
          readiness_tier: string
          reason_summary?: string[]
          recommendation_version: string
          recommended_action: string
          recommended_path: string
          registration_id: string
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
        }
        Update: {
          generated_at?: string
          id?: string
          outreach_authorized?: boolean
          outreach_authorized_at?: string | null
          outreach_authorized_by?: string | null
          readiness_score?: number
          readiness_tier?: string
          reason_summary?: string[]
          recommendation_version?: string
          recommended_action?: string
          recommended_path?: string
          registration_id?: string
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "family_squares_next_step_reviews_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "zoom_meeting_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      family_squares_sms_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          kind: string
          meeting_date: string
          optin_id: string
          provider_message_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          kind?: string
          meeting_date: string
          optin_id: string
          provider_message_id?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          kind?: string
          meeting_date?: string
          optin_id?: string
          provider_message_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_squares_sms_log_optin_id_fkey"
            columns: ["optin_id"]
            isOneToOne: false
            referencedRelation: "family_squares_sms_optins"
            referencedColumns: ["id"]
          },
        ]
      }
      family_squares_sms_optins: {
        Row: {
          confirmation_sent_at: string | null
          consent_text: string
          consented_at: string
          created_at: string
          email: string
          id: string
          opted_out_at: string | null
          phone: string
          registration_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmation_sent_at?: string | null
          consent_text: string
          consented_at?: string
          created_at?: string
          email: string
          id?: string
          opted_out_at?: string | null
          phone: string
          registration_id?: string | null
          updated_at?: string
        }
        Update: {
          confirmation_sent_at?: string | null
          consent_text?: string
          consented_at?: string
          created_at?: string
          email?: string
          id?: string
          opted_out_at?: string | null
          phone?: string
          registration_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_squares_sms_optins_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "zoom_meeting_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      family_squares_weekly_checkins: {
        Row: {
          biggest_disagreement: string | null
          changed_this_week: string | null
          created_by_user_id: string | null
          decision_facing: string | null
          desired_help: string | null
          id: string
          immediate_safety_concern: boolean
          registration_id: string
          source: string
          submitted_at: string
        }
        ComputedFields: never
        Insert: {
          biggest_disagreement?: string | null
          changed_this_week?: string | null
          created_by_user_id?: string | null
          decision_facing?: string | null
          desired_help?: string | null
          id?: string
          immediate_safety_concern?: boolean
          registration_id: string
          source?: string
          submitted_at?: string
        }
        Update: {
          biggest_disagreement?: string | null
          changed_this_week?: string | null
          created_by_user_id?: string | null
          decision_facing?: string | null
          desired_help?: string | null
          id?: string
          immediate_safety_concern?: boolean
          registration_id?: string
          source?: string
          submitted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_squares_weekly_checkins_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: true
            referencedRelation: "zoom_meeting_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_badges: {
        Row: {
          color: string
          created_at: string
          criteria_type: string
          criteria_value: number | null
          description: string
          icon: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          criteria_type: string
          criteria_value?: number | null
          description: string
          icon: string
          id?: string
          name: string
        }
        Update: {
          color?: string
          created_at?: string
          criteria_type?: string
          criteria_value?: number | null
          description?: string
          icon?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      forum_bookmarks: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_bookmarks_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_bookmarks_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts_secure"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_daily_prompts: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          last_used_at: string | null
          prompt_text: string
          topic_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_used_at?: string | null
          prompt_text: string
          topic_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_used_at?: string | null
          prompt_text?: string
          topic_id?: string
        }
        Relationships: []
      }
      forum_member_spotlights: {
        Row: {
          created_at: string
          id: string
          month: string
          reason: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          month: string
          reason?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          month?: string
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      forum_mentions: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          mentioned_user_id: string
          mentioning_user_id: string
          post_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          mentioned_user_id: string
          mentioning_user_id: string
          post_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          mentioned_user_id?: string
          mentioning_user_id?: string
          post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_mentions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_mentions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts_secure"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_notification_log: {
        Row: {
          created_at: string
          id: string
          kind: string
          post_id: string
          recipient_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          post_id: string
          recipient_user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          post_id?: string
          recipient_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_notification_log_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_notification_log_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts_secure"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_poll_options: {
        Row: {
          created_at: string
          display_order: number
          id: string
          option_text: string
          poll_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          option_text: string
          poll_id: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          option_text?: string
          poll_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_poll_options_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "forum_polls"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_poll_votes: {
        Row: {
          created_at: string
          id: string
          option_id: string
          poll_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          option_id: string
          poll_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          option_id?: string
          poll_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_poll_votes_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "forum_poll_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_poll_votes_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "forum_polls"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_polls: {
        Row: {
          allows_multiple: boolean
          created_at: string
          ends_at: string | null
          id: string
          post_id: string
          question: string
        }
        ComputedFields: never
        Insert: {
          allows_multiple?: boolean
          created_at?: string
          ends_at?: string | null
          id?: string
          post_id: string
          question: string
        }
        Update: {
          allows_multiple?: boolean
          created_at?: string
          ends_at?: string | null
          id?: string
          post_id?: string
          question?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_polls_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: true
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_polls_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: true
            referencedRelation: "forum_posts_secure"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_post_drafts: {
        Row: {
          content: string
          created_at: string
          id: string
          is_anonymous: boolean
          parent_post_id: string | null
          title: string | null
          topic_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          parent_post_id?: string | null
          title?: string | null
          topic_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          parent_post_id?: string | null
          title?: string | null
          topic_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_post_drafts_parent_post_id_fkey"
            columns: ["parent_post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_post_drafts_parent_post_id_fkey"
            columns: ["parent_post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts_secure"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_post_reactions: {
        Row: {
          created_at: string
          id: string
          post_id: string
          reaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          reaction_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_post_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_post_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts_secure"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_posts: {
        Row: {
          content: string
          created_at: string
          id: string
          is_anonymous: boolean
          is_pinned: boolean
          needs_support: boolean
          parent_post_id: string | null
          title: string | null
          topic_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          is_pinned?: boolean
          needs_support?: boolean
          parent_post_id?: string | null
          title?: string | null
          topic_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          is_pinned?: boolean
          needs_support?: boolean
          parent_post_id?: string | null
          title?: string | null
          topic_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_posts_parent_post_id_fkey"
            columns: ["parent_post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_posts_parent_post_id_fkey"
            columns: ["parent_post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts_secure"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_topic_follows: {
        Row: {
          created_at: string
          id: string
          topic_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          topic_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          topic_id?: string
          user_id?: string
        }
        Relationships: []
      }
      guide_views: {
        Row: {
          guide_name: string
          guide_path: string
          id: string
          session_id: string | null
          user_id: string | null
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          guide_name: string
          guide_path: string
          id?: string
          session_id?: string | null
          user_id?: string | null
          viewed_at?: string
        }
        Update: {
          guide_name?: string
          guide_path?: string
          id?: string
          session_id?: string | null
          user_id?: string | null
          viewed_at?: string
        }
        Relationships: []
      }
      journal_entries: {
        Row: {
          content: string
          created_at: string
          id: string
          is_private: boolean
          mood: string | null
          related_resource_name: string | null
          related_resource_path: string | null
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_private?: boolean
          mood?: string | null
          related_resource_name?: string | null
          related_resource_path?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_private?: boolean
          mood?: string | null
          related_resource_name?: string | null
          related_resource_path?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      meeting_blocklist: {
        Row: {
          blocked_last_name: string | null
          created_at: string
          created_by: string | null
          email: string | null
          id: string
          notes: string | null
          reason: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blocked_last_name?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          notes?: string | null
          reason?: string | null
          updated_at?: string
        }
        Update: {
          blocked_last_name?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          notes?: string | null
          reason?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      meeting_qa_archive: {
        Row: {
          answer: string
          created_at: string
          id: string
          is_published: boolean
          meeting_date: string | null
          question: string
          source_registration_id: string | null
          tags: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer?: string
          created_at?: string
          id?: string
          is_published?: boolean
          meeting_date?: string | null
          question: string
          source_registration_id?: string | null
          tags?: string[]
          updated_at?: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          is_published?: boolean
          meeting_date?: string | null
          question?: string
          source_registration_id?: string | null
          tags?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      member_email_log: {
        Row: {
          created_at: string
          id: string
          kind: string
          period_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          period_key: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          period_key?: string
          user_id?: string
        }
        Relationships: []
      }
      member_learning_paths: {
        Row: {
          started_at: string
          track_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          started_at?: string
          track_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          started_at?: string
          track_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      member_visits: {
        Row: {
          created_at: string
          first_path: string | null
          user_id: string
          visit_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_path?: string | null
          user_id: string
          visit_date?: string
        }
        Update: {
          created_at?: string
          first_path?: string | null
          user_id?: string
          visit_date?: string
        }
        Relationships: []
      }
      member_warnings: {
        Row: {
          admin_notes: string | null
          created_at: string
          id: string
          member_id: string
          moderator_id: string
          post_content: string | null
          reason: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          warning_type: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          id?: string
          member_id: string
          moderator_id: string
          post_content?: string | null
          reason: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          warning_type: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          id?: string
          member_id?: string
          moderator_id?: string
          post_content?: string | null
          reason?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          warning_type?: string
        }
        Relationships: []
      }
      pending_consultation_orders: {
        Row: {
          booking_payload: NonNullable<Json>
          created_at: string | null
          id: string
          paypal_order_id: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          booking_payload: NonNullable<Json>
          created_at?: string | null
          id?: string
          paypal_order_id?: string | null
          status?: string | null
        }
        Update: {
          booking_payload?: NonNullable<Json>
          created_at?: string | null
          id?: string
          paypal_order_id?: string | null
          status?: string | null
        }
        Relationships: []
      }
      pending_free_memberships: {
        Row: {
          claimed_at: string | null
          created_at: string
          email: string
          id: string
          invited_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          created_at?: string
          email: string
          id?: string
          invited_by?: string | null
          status?: string
        }
        Update: {
          claimed_at?: string | null
          created_at?: string
          email?: string
          id?: string
          invited_by?: string | null
          status?: string
        }
        Relationships: []
      }
      pending_topic_requests: {
        Row: {
          admin_notes: string | null
          created_at: string
          id: string
          post_content: string
          post_title: string
          requested_by: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          topic_description: string
          topic_title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          id?: string
          post_content: string
          post_title: string
          requested_by: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          topic_description: string
          topic_title: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          id?: string
          post_content?: string
          post_title?: string
          requested_by?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          topic_description?: string
          topic_title?: string
          updated_at?: string
        }
        Relationships: []
      }
      private_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          is_read: boolean
          recipient_id: string
          sender_id: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_read?: boolean
          recipient_id: string
          sender_id: string
          subject: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_read?: boolean
          recipient_id?: string
          sender_id?: string
          subject?: string
          updated_at?: string
        }
        Relationships: []
      }
      profile_private: {
        Row: {
          created_at: string
          email: string
          phone_number: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          phone_number?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          phone_number?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          agreed_to_code_of_conduct: boolean | null
          code_of_conduct_agreed_at: string | null
          created_at: string | null
          first_name: string
          id: string
          last_name: string
          updated_at: string | null
          username: string | null
          webinar_reminders_opted_in: boolean | null
        }
        ComputedFields: never
        Insert: {
          agreed_to_code_of_conduct?: boolean | null
          code_of_conduct_agreed_at?: string | null
          created_at?: string | null
          first_name: string
          id: string
          last_name: string
          updated_at?: string | null
          username?: string | null
          webinar_reminders_opted_in?: boolean | null
        }
        Update: {
          agreed_to_code_of_conduct?: boolean | null
          code_of_conduct_agreed_at?: string | null
          created_at?: string | null
          first_name?: string
          id?: string
          last_name?: string
          updated_at?: string | null
          username?: string | null
          webinar_reminders_opted_in?: boolean | null
        }
        Relationships: []
      }
      promo_code_usage: {
        Row: {
          code: string
          created_at: string
          current_uses: number
          id: string
          is_active: boolean
          max_uses: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          current_uses?: number
          id?: string
          is_active?: boolean
          max_uses?: number
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          current_uses?: number
          id?: string
          is_active?: boolean
          max_uses?: number
          updated_at?: string
        }
        Relationships: []
      }
      provider_availability: {
        Row: {
          created_at: string
          day_of_week: number
          end_time: string
          id: string
          is_active: boolean
          provider_id: string
          start_time: string
          timezone: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_of_week: number
          end_time: string
          id?: string
          is_active?: boolean
          provider_id: string
          start_time: string
          timezone?: string
        }
        Update: {
          created_at?: string
          day_of_week?: number
          end_time?: string
          id?: string
          is_active?: boolean
          provider_id?: string
          start_time?: string
          timezone?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_availability_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "consultation_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_availability_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "consultation_providers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_clicks: {
        Row: {
          city: string | null
          click_type: string
          clicked_at: string
          country: string | null
          id: string
          provider_id: string
          referrer: string | null
          region: string | null
          session_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          click_type?: string
          clicked_at?: string
          country?: string | null
          id?: string
          provider_id: string
          referrer?: string | null
          region?: string | null
          session_id: string
          user_agent?: string | null
        }
        Update: {
          city?: string | null
          click_type?: string
          clicked_at?: string
          country?: string | null
          id?: string
          provider_id?: string
          referrer?: string | null
          region?: string | null
          session_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "provider_clicks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_clicks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_submissions_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_date_overrides: {
        Row: {
          created_at: string
          end_time: string | null
          id: string
          is_available: boolean
          notes: string | null
          override_date: string
          provider_id: string
          start_time: string | null
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_time?: string | null
          id?: string
          is_available?: boolean
          notes?: string | null
          override_date: string
          provider_id: string
          start_time?: string | null
          timezone?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          end_time?: string | null
          id?: string
          is_available?: boolean
          notes?: string | null
          override_date?: string
          provider_id?: string
          start_time?: string | null
          timezone?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_date_overrides_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "consultation_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_date_overrides_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "consultation_providers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_inquiries: {
        Row: {
          best_time: string | null
          created_at: string
          email: string | null
          id: string
          note: string | null
          phone: string | null
          provider_id: string | null
          provider_name: string | null
          relationship: string | null
          requester_name: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          best_time?: string | null
          created_at?: string
          email?: string | null
          id?: string
          note?: string | null
          phone?: string | null
          provider_id?: string | null
          provider_name?: string | null
          relationship?: string | null
          requester_name?: string | null
          status?: string
        }
        Update: {
          best_time?: string | null
          created_at?: string
          email?: string | null
          id?: string
          note?: string | null
          phone?: string | null
          provider_id?: string | null
          provider_name?: string | null
          relationship?: string | null
          requester_name?: string | null
          status?: string
        }
        Relationships: []
      }
      provider_submissions: {
        Row: {
          accepts_mat_residents: boolean | null
          address: string | null
          adolescent_services: boolean | null
          also_provides_outpatient: boolean | null
          also_provides_sober_living: boolean | null
          awake_staff_24_7: boolean | null
          case_management_services: boolean | null
          category: string
          chores_required: boolean | null
          cip_certified: boolean | null
          city: string | null
          co_occurring_diagnoses: string[] | null
          cost: string | null
          created_at: string | null
          curfew_time: string | null
          daily_companion_fee: string | null
          description_of_services: string | null
          detox_available: boolean | null
          detox_only_services: boolean | null
          email: string
          facebook_url: string | null
          faith_based_services: boolean | null
          gender_specific_treatment: string[] | null
          has_valid_passport: boolean | null
          hourly_coaching_rate: string | null
          hourly_coaching_sessions: boolean | null
          house_meetings_per_week: number | null
          id: string
          in_person_companion_work: boolean | null
          instagram_url: string | null
          insurances_accepted: string[] | null
          intervention_modalities: string[] | null
          items_included_in_cost: string[] | null
          job_assistance_provided: boolean | null
          languages_spoken: string[] | null
          legal_assistance_types: string[] | null
          length_of_services: string | null
          lgbt_supportive: boolean | null
          license_current_good_standing: boolean | null
          logo_url: string | null
          mandatory_curfew: boolean | null
          mandatory_house_meetings: boolean | null
          medication_administration: string | null
          military_first_responder_care: boolean | null
          minimum_time_since_last_use: string | null
          parent_submission_id: string | null
          phone_number: string
          provider_name: string
          recovery_fellowships: string[] | null
          required_meetings_per_week: string | null
          residents_expected_to_work: boolean | null
          sliding_scale_available: boolean | null
          state: string | null
          status: string | null
          submitted_by: string | null
          substance_use_disorder_experience: boolean | null
          telehealth_available: boolean | null
          therapeutic_modalities: string[] | null
          tiktok_url: string | null
          total_treatment_beds: number | null
          travel_expenses_included: boolean | null
          updated_at: string | null
          website: string | null
          works_internationally: boolean | null
          works_nationally: boolean | null
          year_started: number | null
          youtube_url: string | null
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          accepts_mat_residents?: boolean | null
          address?: string | null
          adolescent_services?: boolean | null
          also_provides_outpatient?: boolean | null
          also_provides_sober_living?: boolean | null
          awake_staff_24_7?: boolean | null
          case_management_services?: boolean | null
          category: string
          chores_required?: boolean | null
          cip_certified?: boolean | null
          city?: string | null
          co_occurring_diagnoses?: string[] | null
          cost?: string | null
          created_at?: string | null
          curfew_time?: string | null
          daily_companion_fee?: string | null
          description_of_services?: string | null
          detox_available?: boolean | null
          detox_only_services?: boolean | null
          email: string
          facebook_url?: string | null
          faith_based_services?: boolean | null
          gender_specific_treatment?: string[] | null
          has_valid_passport?: boolean | null
          hourly_coaching_rate?: string | null
          hourly_coaching_sessions?: boolean | null
          house_meetings_per_week?: number | null
          id?: string
          in_person_companion_work?: boolean | null
          instagram_url?: string | null
          insurances_accepted?: string[] | null
          intervention_modalities?: string[] | null
          items_included_in_cost?: string[] | null
          job_assistance_provided?: boolean | null
          languages_spoken?: string[] | null
          legal_assistance_types?: string[] | null
          length_of_services?: string | null
          lgbt_supportive?: boolean | null
          license_current_good_standing?: boolean | null
          logo_url?: string | null
          mandatory_curfew?: boolean | null
          mandatory_house_meetings?: boolean | null
          medication_administration?: string | null
          military_first_responder_care?: boolean | null
          minimum_time_since_last_use?: string | null
          parent_submission_id?: string | null
          phone_number: string
          provider_name: string
          recovery_fellowships?: string[] | null
          required_meetings_per_week?: string | null
          residents_expected_to_work?: boolean | null
          sliding_scale_available?: boolean | null
          state?: string | null
          status?: string | null
          submitted_by?: string | null
          substance_use_disorder_experience?: boolean | null
          telehealth_available?: boolean | null
          therapeutic_modalities?: string[] | null
          tiktok_url?: string | null
          total_treatment_beds?: number | null
          travel_expenses_included?: boolean | null
          updated_at?: string | null
          website?: string | null
          works_internationally?: boolean | null
          works_nationally?: boolean | null
          year_started?: number | null
          youtube_url?: string | null
          zip_code?: string | null
        }
        Update: {
          accepts_mat_residents?: boolean | null
          address?: string | null
          adolescent_services?: boolean | null
          also_provides_outpatient?: boolean | null
          also_provides_sober_living?: boolean | null
          awake_staff_24_7?: boolean | null
          case_management_services?: boolean | null
          category?: string
          chores_required?: boolean | null
          cip_certified?: boolean | null
          city?: string | null
          co_occurring_diagnoses?: string[] | null
          cost?: string | null
          created_at?: string | null
          curfew_time?: string | null
          daily_companion_fee?: string | null
          description_of_services?: string | null
          detox_available?: boolean | null
          detox_only_services?: boolean | null
          email?: string
          facebook_url?: string | null
          faith_based_services?: boolean | null
          gender_specific_treatment?: string[] | null
          has_valid_passport?: boolean | null
          hourly_coaching_rate?: string | null
          hourly_coaching_sessions?: boolean | null
          house_meetings_per_week?: number | null
          id?: string
          in_person_companion_work?: boolean | null
          instagram_url?: string | null
          insurances_accepted?: string[] | null
          intervention_modalities?: string[] | null
          items_included_in_cost?: string[] | null
          job_assistance_provided?: boolean | null
          languages_spoken?: string[] | null
          legal_assistance_types?: string[] | null
          length_of_services?: string | null
          lgbt_supportive?: boolean | null
          license_current_good_standing?: boolean | null
          logo_url?: string | null
          mandatory_curfew?: boolean | null
          mandatory_house_meetings?: boolean | null
          medication_administration?: string | null
          military_first_responder_care?: boolean | null
          minimum_time_since_last_use?: string | null
          parent_submission_id?: string | null
          phone_number?: string
          provider_name?: string
          recovery_fellowships?: string[] | null
          required_meetings_per_week?: string | null
          residents_expected_to_work?: boolean | null
          sliding_scale_available?: boolean | null
          state?: string | null
          status?: string | null
          submitted_by?: string | null
          substance_use_disorder_experience?: boolean | null
          telehealth_available?: boolean | null
          therapeutic_modalities?: string[] | null
          tiktok_url?: string | null
          total_treatment_beds?: number | null
          travel_expenses_included?: boolean | null
          updated_at?: string | null
          website?: string | null
          works_internationally?: boolean | null
          works_nationally?: boolean | null
          year_started?: number | null
          youtube_url?: string | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "provider_submissions_parent_submission_id_fkey"
            columns: ["parent_submission_id"]
            isOneToOne: false
            referencedRelation: "provider_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_submissions_parent_submission_id_fkey"
            columns: ["parent_submission_id"]
            isOneToOne: false
            referencedRelation: "provider_submissions_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_subscriptions: {
        Row: {
          access_ends_at: string | null
          amount: number
          app_grace_until: string | null
          cancellation_reason: string | null
          cancellation_source: string | null
          cancelled_at: string | null
          created_at: string
          id: string
          next_billing_date: string | null
          paypal_cancel_confirmed_at: string | null
          paypal_subscription_id: string | null
          plan_type: string
          provider_submission_id: string | null
          start_date: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_ends_at?: string | null
          amount: number
          app_grace_until?: string | null
          cancellation_reason?: string | null
          cancellation_source?: string | null
          cancelled_at?: string | null
          created_at?: string
          id?: string
          next_billing_date?: string | null
          paypal_cancel_confirmed_at?: string | null
          paypal_subscription_id?: string | null
          plan_type: string
          provider_submission_id?: string | null
          start_date?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_ends_at?: string | null
          amount?: number
          app_grace_until?: string | null
          cancellation_reason?: string | null
          cancellation_source?: string | null
          cancelled_at?: string | null
          created_at?: string
          id?: string
          next_billing_date?: string | null
          paypal_cancel_confirmed_at?: string | null
          paypal_subscription_id?: string | null
          plan_type?: string
          provider_submission_id?: string | null
          start_date?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_subscriptions_provider_submission_id_fkey"
            columns: ["provider_submission_id"]
            isOneToOne: false
            referencedRelation: "provider_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_subscriptions_provider_submission_id_fkey"
            columns: ["provider_submission_id"]
            isOneToOne: false
            referencedRelation: "provider_submissions_public"
            referencedColumns: ["id"]
          },
        ]
      }
      readiness_radar_export_audit: {
        Row: {
          attendance_count: number
          caller_fingerprint: string | null
          checkin_count: number
          error_code: string | null
          id: string
          lookback_days: number
          registration_count: number
          request_id: string
          requested_at: string
          response_status: string
        }
        ComputedFields: never
        Insert: {
          attendance_count?: number
          caller_fingerprint?: string | null
          checkin_count?: number
          error_code?: string | null
          id?: string
          lookback_days: number
          registration_count?: number
          request_id: string
          requested_at?: string
          response_status: string
        }
        Update: {
          attendance_count?: number
          caller_fingerprint?: string | null
          checkin_count?: number
          error_code?: string | null
          id?: string
          lookback_days?: number
          registration_count?: number
          request_id?: string
          requested_at?: string
          response_status?: string
        }
        Relationships: []
      }
      recording_worksheets: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number
          id: string
          recording_id: string
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size: number
          id?: string
          recording_id: string
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number
          id?: string
          recording_id?: string
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "recording_worksheets_recording_id_fkey"
            columns: ["recording_id"]
            isOneToOne: false
            referencedRelation: "zoom_call_recordings"
            referencedColumns: ["id"]
          },
        ]
      }
      roadmap_assessments: {
        Row: {
          created_at: string | null
          current_situation: string | null
          desired_help: string | null
          duration: string | null
          id: string
          prior_treatment: string | null
          relationship: string | null
          safety_concerns: string | null
          session_token: string
          stage_assigned: string | null
          substances: string[] | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_situation?: string | null
          desired_help?: string | null
          duration?: string | null
          id?: string
          prior_treatment?: string | null
          relationship?: string | null
          safety_concerns?: string | null
          session_token?: string
          stage_assigned?: string | null
          substances?: string[] | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          current_situation?: string | null
          desired_help?: string | null
          duration?: string | null
          id?: string
          prior_treatment?: string | null
          relationship?: string | null
          safety_concerns?: string | null
          session_token?: string
          stage_assigned?: string | null
          substances?: string[] | null
          user_id?: string | null
        }
        Relationships: []
      }
      roadmap_users: {
        Row: {
          assessment_id: string | null
          checklist_progress: Json | null
          created_at: string | null
          current_stage: string | null
          email: string
          id: string
          last_checkin: string | null
        }
        ComputedFields: never
        Insert: {
          assessment_id?: string | null
          checklist_progress?: Json | null
          created_at?: string | null
          current_stage?: string | null
          email: string
          id?: string
          last_checkin?: string | null
        }
        Update: {
          assessment_id?: string | null
          checklist_progress?: Json | null
          created_at?: string | null
          current_stage?: string | null
          email?: string
          id?: string
          last_checkin?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "roadmap_users_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "roadmap_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          is_public: boolean
          key: string
          updated_at: string
          updated_by: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          is_public?: boolean
          key: string
          updated_at?: string
          updated_by?: string | null
          value: string
        }
        Update: {
          is_public?: boolean
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      survey_questions: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_standard: boolean
          options: Json | null
          question_text: string
          question_type: string
          survey_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_standard?: boolean
          options?: Json | null
          question_text: string
          question_type?: string
          survey_id: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_standard?: boolean
          options?: Json | null
          question_text?: string
          question_type?: string
          survey_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_questions_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_responses: {
        Row: {
          answers: NonNullable<Json>
          id: string
          submitted_at: string
          survey_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          id?: string
          submitted_at?: string
          survey_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          id?: string
          submitted_at?: string
          survey_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_responses_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      surveys: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          city: string
          created_at: string
          experience: string
          first_name: string
          id: string
          is_approved: boolean
          last_initial: string
          rating: number
          state: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city: string
          created_at?: string
          experience: string
          first_name: string
          id?: string
          is_approved?: boolean
          last_initial: string
          rating: number
          state: string
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string
          created_at?: string
          experience?: string
          first_name?: string
          id?: string
          is_approved?: boolean
          last_initial?: string
          rating?: number
          state?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_forum_badges: {
        Row: {
          awarded_at: string
          awarded_by: string | null
          badge_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          awarded_at?: string
          awarded_by?: string | null
          badge_id: string
          id?: string
          user_id: string
        }
        Update: {
          awarded_at?: string
          awarded_by?: string | null
          badge_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_forum_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "forum_badges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notification_preferences: {
        Row: {
          created_at: string
          followed_topic_notifications: boolean
          id: string
          mention_notifications: boolean
          reply_notifications: boolean
          updated_at: string
          user_id: string
          weekly_education_nudge: boolean
          weekly_forum_digest: boolean
          weekly_member_note: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          followed_topic_notifications?: boolean
          id?: string
          mention_notifications?: boolean
          reply_notifications?: boolean
          updated_at?: string
          user_id: string
          weekly_education_nudge?: boolean
          weekly_forum_digest?: boolean
          weekly_member_note?: boolean
        }
        Update: {
          created_at?: string
          followed_topic_notifications?: boolean
          id?: string
          mention_notifications?: boolean
          reply_notifications?: boolean
          updated_at?: string
          user_id?: string
          weekly_education_nudge?: boolean
          weekly_forum_digest?: boolean
          weekly_member_note?: boolean
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      workbook_entries: {
        Row: {
          answers: NonNullable<Json>
          completed_at: string
          exercise_id: string
          id: string
          output: NonNullable<Json>
          score: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          completed_at?: string
          exercise_id: string
          id?: string
          output?: NonNullable<Json>
          score?: number | null
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          completed_at?: string
          exercise_id?: string
          id?: string
          output?: NonNullable<Json>
          score?: number | null
          user_id?: string
        }
        Relationships: []
      }
      worksheet_responses: {
        Row: {
          created_at: string
          id: string
          responses: NonNullable<Json>
          updated_at: string
          user_id: string
          worksheet_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          responses?: NonNullable<Json>
          updated_at?: string
          user_id: string
          worksheet_key: string
        }
        Update: {
          created_at?: string
          id?: string
          responses?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          worksheet_key?: string
        }
        Relationships: []
      }
      zoom_attendance: {
        Row: {
          created_at: string
          duration_minutes: number | null
          id: string
          join_time: string
          leave_time: string | null
          meeting_date: string
          participant_email: string | null
          participant_name: string
          referral_registration_id: string | null
          registration_id: string | null
          zoom_meeting_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_minutes?: number | null
          id?: string
          join_time: string
          leave_time?: string | null
          meeting_date: string
          participant_email?: string | null
          participant_name: string
          referral_registration_id?: string | null
          registration_id?: string | null
          zoom_meeting_id: string
        }
        Update: {
          created_at?: string
          duration_minutes?: number | null
          id?: string
          join_time?: string
          leave_time?: string | null
          meeting_date?: string
          participant_email?: string | null
          participant_name?: string
          referral_registration_id?: string | null
          registration_id?: string | null
          zoom_meeting_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "zoom_attendance_referral_registration_id_fkey"
            columns: ["referral_registration_id"]
            isOneToOne: false
            referencedRelation: "zoom_meeting_registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "zoom_attendance_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "zoom_meeting_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      zoom_call_recordings: {
        Row: {
          created_at: string
          description: string | null
          duration_minutes: number | null
          id: string
          is_published: boolean
          key_timestamps: NonNullable<Json>
          recording_date: string
          show_notes: string | null
          tags: string[]
          thumbnail_url: string | null
          title: string
          updated_at: string
          youtube_url: string
          zoom_passcode: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          is_published?: boolean
          key_timestamps?: NonNullable<Json>
          recording_date: string
          show_notes?: string | null
          tags?: string[]
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          youtube_url: string
          zoom_passcode?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          is_published?: boolean
          key_timestamps?: NonNullable<Json>
          recording_date?: string
          show_notes?: string | null
          tags?: string[]
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          youtube_url?: string
          zoom_passcode?: string | null
        }
        Relationships: []
      }
      zoom_link_clicks: {
        Row: {
          clicked_at: string
          id: string
          ip_address: string | null
          meeting_date: string
          registration_email: string
          registration_id: string | null
          registration_name: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string
          id?: string
          ip_address?: string | null
          meeting_date: string
          registration_email: string
          registration_id?: string | null
          registration_name: string
          user_agent?: string | null
        }
        Update: {
          clicked_at?: string
          id?: string
          ip_address?: string | null
          meeting_date?: string
          registration_email?: string
          registration_id?: string | null
          registration_name?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "zoom_link_clicks_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "zoom_meeting_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      zoom_meeting_registrations: {
        Row: {
          auto_register: boolean
          consent_email_list: boolean
          created_at: string
          email: string
          followup_sequence_status: string
          id: string
          language: string
          last_followup_at: string | null
          lead_reasons: string[]
          lead_score: number
          lead_tier: string
          meeting_date: string
          name: string
          next_followup_at: string | null
          next_revenue_action: string
          nme_attributed: boolean
          phone: string
          preferred_contact_date: string | null
          preferred_contact_time: string | null
          preferred_timezone: string | null
          question: string
          registration_source: string
          request_follow_up: boolean
          revenue_path: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auto_register?: boolean
          consent_email_list?: boolean
          created_at?: string
          email: string
          followup_sequence_status?: string
          id?: string
          language?: string
          last_followup_at?: string | null
          lead_reasons?: string[]
          lead_score?: number
          lead_tier?: string
          meeting_date?: string
          name: string
          next_followup_at?: string | null
          next_revenue_action?: string
          nme_attributed?: boolean
          phone: string
          preferred_contact_date?: string | null
          preferred_contact_time?: string | null
          preferred_timezone?: string | null
          question: string
          registration_source?: string
          request_follow_up?: boolean
          revenue_path?: string
          user_id?: string | null
        }
        Update: {
          auto_register?: boolean
          consent_email_list?: boolean
          created_at?: string
          email?: string
          followup_sequence_status?: string
          id?: string
          language?: string
          last_followup_at?: string | null
          lead_reasons?: string[]
          lead_score?: number
          lead_tier?: string
          meeting_date?: string
          name?: string
          next_followup_at?: string | null
          next_revenue_action?: string
          nme_attributed?: boolean
          phone?: string
          preferred_contact_date?: string | null
          preferred_contact_time?: string | null
          preferred_timezone?: string | null
          question?: string
          registration_source?: string
          request_follow_up?: boolean
          revenue_path?: string
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      consultation_providers_public: {
        Row: {
          bio: string | null
          created_at: string | null
          full_name: string | null
          id: string | null
          photo_url: string | null
          session_duration_minutes: number | null
          session_rate: number | null
          specialties: string[] | null
          status: string | null
          timezone: string | null
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string | null
          photo_url?: string | null
          session_duration_minutes?: number | null
          session_rate?: number | null
          specialties?: string[] | null
          status?: string | null
          timezone?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          bio?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string | null
          photo_url?: string | null
          session_duration_minutes?: number | null
          session_rate?: number | null
          specialties?: string[] | null
          status?: string | null
          timezone?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      forum_posts_secure: {
        Row: {
          author_is_staff: boolean | null
          content: string | null
          created_at: string | null
          id: string | null
          is_anonymous: boolean | null
          is_mine: boolean | null
          is_pinned: boolean | null
          needs_support: boolean | null
          parent_post_id: string | null
          title: string | null
          topic_id: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          author_is_staff?: never
          content?: string | null
          created_at?: string | null
          id?: string | null
          is_anonymous?: boolean | null
          is_mine?: never
          is_pinned?: boolean | null
          needs_support?: boolean | null
          parent_post_id?: string | null
          title?: string | null
          topic_id?: string | null
          updated_at?: string | null
          user_id?: never
        }
        Update: {
          author_is_staff?: never
          content?: string | null
          created_at?: string | null
          id?: string | null
          is_anonymous?: boolean | null
          is_mine?: never
          is_pinned?: boolean | null
          needs_support?: boolean | null
          parent_post_id?: string | null
          title?: string | null
          topic_id?: string | null
          updated_at?: string | null
          user_id?: never
        }
        Relationships: [
          {
            foreignKeyName: "forum_posts_parent_post_id_fkey"
            columns: ["parent_post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_posts_parent_post_id_fkey"
            columns: ["parent_post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts_secure"
            referencedColumns: ["id"]
          },
        ]
      }
      guide_analytics: {
        Row: {
          guide_name: string | null
          guide_path: string | null
          month: string | null
          total_views: number | null
          unique_sessions: number | null
          unique_users: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      provider_click_analytics: {
        Row: {
          card_views: number | null
          category: string | null
          city: string | null
          clicks_last_30_days: number | null
          clicks_last_7_days: number | null
          email_clicks: number | null
          first_click: string | null
          last_click: string | null
          phone_clicks: number | null
          provider_id: string | null
          provider_name: string | null
          state: string | null
          total_clicks: number | null
          unique_visitors: number | null
          website_clicks: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "provider_clicks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_clicks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "provider_submissions_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_submissions_public: {
        Row: {
          accepts_mat_residents: boolean | null
          address: string | null
          adolescent_services: boolean | null
          also_provides_outpatient: boolean | null
          also_provides_sober_living: boolean | null
          awake_staff_24_7: boolean | null
          case_management_services: boolean | null
          category: string | null
          chores_required: boolean | null
          cip_certified: boolean | null
          city: string | null
          co_occurring_diagnoses: string[] | null
          cost: string | null
          created_at: string | null
          curfew_time: string | null
          daily_companion_fee: string | null
          description_of_services: string | null
          detox_available: boolean | null
          detox_only_services: boolean | null
          facebook_url: string | null
          faith_based_services: boolean | null
          gender_specific_treatment: string[] | null
          has_valid_passport: boolean | null
          hourly_coaching_rate: string | null
          hourly_coaching_sessions: boolean | null
          house_meetings_per_week: number | null
          id: string | null
          in_person_companion_work: boolean | null
          instagram_url: string | null
          insurances_accepted: string[] | null
          intervention_modalities: string[] | null
          items_included_in_cost: string[] | null
          job_assistance_provided: boolean | null
          languages_spoken: string[] | null
          legal_assistance_types: string[] | null
          length_of_services: string | null
          lgbt_supportive: boolean | null
          license_current_good_standing: boolean | null
          logo_url: string | null
          mandatory_curfew: boolean | null
          mandatory_house_meetings: boolean | null
          medication_administration: string | null
          military_first_responder_care: boolean | null
          minimum_time_since_last_use: string | null
          parent_submission_id: string | null
          provider_name: string | null
          recovery_fellowships: string[] | null
          required_meetings_per_week: string | null
          residents_expected_to_work: boolean | null
          sliding_scale_available: boolean | null
          state: string | null
          status: string | null
          submitted_by: string | null
          substance_use_disorder_experience: boolean | null
          telehealth_available: boolean | null
          therapeutic_modalities: string[] | null
          tiktok_url: string | null
          total_treatment_beds: number | null
          travel_expenses_included: boolean | null
          updated_at: string | null
          website: string | null
          works_internationally: boolean | null
          works_nationally: boolean | null
          year_started: number | null
          youtube_url: string | null
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          accepts_mat_residents?: boolean | null
          address?: never
          adolescent_services?: boolean | null
          also_provides_outpatient?: boolean | null
          also_provides_sober_living?: boolean | null
          awake_staff_24_7?: boolean | null
          case_management_services?: boolean | null
          category?: string | null
          chores_required?: boolean | null
          cip_certified?: boolean | null
          city?: string | null
          co_occurring_diagnoses?: string[] | null
          cost?: string | null
          created_at?: string | null
          curfew_time?: string | null
          daily_companion_fee?: string | null
          description_of_services?: string | null
          detox_available?: boolean | null
          detox_only_services?: boolean | null
          facebook_url?: string | null
          faith_based_services?: boolean | null
          gender_specific_treatment?: string[] | null
          has_valid_passport?: boolean | null
          hourly_coaching_rate?: string | null
          hourly_coaching_sessions?: boolean | null
          house_meetings_per_week?: number | null
          id?: string | null
          in_person_companion_work?: boolean | null
          instagram_url?: string | null
          insurances_accepted?: string[] | null
          intervention_modalities?: string[] | null
          items_included_in_cost?: string[] | null
          job_assistance_provided?: boolean | null
          languages_spoken?: string[] | null
          legal_assistance_types?: string[] | null
          length_of_services?: string | null
          lgbt_supportive?: boolean | null
          license_current_good_standing?: boolean | null
          logo_url?: string | null
          mandatory_curfew?: boolean | null
          mandatory_house_meetings?: boolean | null
          medication_administration?: string | null
          military_first_responder_care?: boolean | null
          minimum_time_since_last_use?: string | null
          parent_submission_id?: string | null
          provider_name?: string | null
          recovery_fellowships?: string[] | null
          required_meetings_per_week?: string | null
          residents_expected_to_work?: boolean | null
          sliding_scale_available?: boolean | null
          state?: string | null
          status?: string | null
          submitted_by?: string | null
          substance_use_disorder_experience?: boolean | null
          telehealth_available?: boolean | null
          therapeutic_modalities?: string[] | null
          tiktok_url?: string | null
          total_treatment_beds?: number | null
          travel_expenses_included?: boolean | null
          updated_at?: string | null
          website?: string | null
          works_internationally?: boolean | null
          works_nationally?: boolean | null
          year_started?: number | null
          youtube_url?: string | null
          zip_code?: string | null
        }
        Update: {
          accepts_mat_residents?: boolean | null
          address?: never
          adolescent_services?: boolean | null
          also_provides_outpatient?: boolean | null
          also_provides_sober_living?: boolean | null
          awake_staff_24_7?: boolean | null
          case_management_services?: boolean | null
          category?: string | null
          chores_required?: boolean | null
          cip_certified?: boolean | null
          city?: string | null
          co_occurring_diagnoses?: string[] | null
          cost?: string | null
          created_at?: string | null
          curfew_time?: string | null
          daily_companion_fee?: string | null
          description_of_services?: string | null
          detox_available?: boolean | null
          detox_only_services?: boolean | null
          facebook_url?: string | null
          faith_based_services?: boolean | null
          gender_specific_treatment?: string[] | null
          has_valid_passport?: boolean | null
          hourly_coaching_rate?: string | null
          hourly_coaching_sessions?: boolean | null
          house_meetings_per_week?: number | null
          id?: string | null
          in_person_companion_work?: boolean | null
          instagram_url?: string | null
          insurances_accepted?: string[] | null
          intervention_modalities?: string[] | null
          items_included_in_cost?: string[] | null
          job_assistance_provided?: boolean | null
          languages_spoken?: string[] | null
          legal_assistance_types?: string[] | null
          length_of_services?: string | null
          lgbt_supportive?: boolean | null
          license_current_good_standing?: boolean | null
          logo_url?: string | null
          mandatory_curfew?: boolean | null
          mandatory_house_meetings?: boolean | null
          medication_administration?: string | null
          military_first_responder_care?: boolean | null
          minimum_time_since_last_use?: string | null
          parent_submission_id?: string | null
          provider_name?: string | null
          recovery_fellowships?: string[] | null
          required_meetings_per_week?: string | null
          residents_expected_to_work?: boolean | null
          sliding_scale_available?: boolean | null
          state?: string | null
          status?: string | null
          submitted_by?: string | null
          substance_use_disorder_experience?: boolean | null
          telehealth_available?: boolean | null
          therapeutic_modalities?: string[] | null
          tiktok_url?: string | null
          total_treatment_beds?: number | null
          travel_expenses_included?: boolean | null
          updated_at?: string | null
          website?: string | null
          works_internationally?: boolean | null
          works_nationally?: boolean | null
          year_started?: number | null
          youtube_url?: string | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "provider_submissions_parent_submission_id_fkey"
            columns: ["parent_submission_id"]
            isOneToOne: false
            referencedRelation: "provider_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_submissions_parent_submission_id_fkey"
            columns: ["parent_submission_id"]
            isOneToOne: false
            referencedRelation: "provider_submissions_public"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      auth_user_id_by_email: { Args: { p_email: string }; Returns: string }
      can_mention_from_post: { Args: { _post_id: string }; Returns: boolean }
      cast_poll_vote: {
        Args: { _choice: number; _token: string }
        Returns: {
          current_choice: number
          option_1_count: number
          option_2_count: number
          poll_id: string
          total_votes: number
        }[]
      }
      claim_app_payment_outbox_batch: {
        Args: { p_batch_size?: number; p_lease_seconds?: number }
        Returns: {
          attempt_count: number
          event_id: string
          id: string
          lease_id: string
          leased_until: string
          payload: Json
        }[]
      }
      claim_family_squares_kiosk_followups: {
        Args: { _limit?: number }
        Returns: {
          attempts: number
          email: string
          meeting_date: string
          name: string
          queue_id: string
          registration_id: string
        }[]
      }
      claim_member_welcome: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      claim_monday_notification: {
        Args: {
          _email: string
          _kind: string
          _meeting_date: string
          _registration_id: string
        }
        Returns: string
      }
      finalize_coaching_capture: {
        Args: {
          p_amount_cents: number
          p_capture_id: string
          p_captured_at: string
          p_currency: string
          p_event_id: string
          p_payload: Json
          p_paypal_order_id: string
          p_service_type: string
          p_session_id: string
        }
        Returns: Json
      }
      finalize_coaching_refund_or_reversal: {
        Args: {
          p_event_id: string
          p_new_status: string
          p_occurred_at: string
          p_original_capture_id: string
          p_payload: Json
        }
        Returns: Json
      }
      find_forum_members_by_username: {
        Args: { _usernames: string[] }
        Returns: {
          id: string
          username: string
        }[]
      }
      finish_monday_notification: {
        Args: { _accepted: boolean; _token: string }
        Returns: boolean
      }
      get_booking_slots: {
        Args: Record<PropertyKey, never>
        Returns: {
          booking_date: string
          end_time: string
          provider_id: string
          start_time: string
          timezone: string
        }[]
      }
      get_consultation_providers_admin: {
        Args: Record<PropertyKey, never>
        Returns: {
          bio: string | null
          created_at: string
          full_name: string
          id: string
          notification_email: string | null
          paypal_email: string
          photo_url: string | null
          session_duration_minutes: number
          session_rate: number
          specialties: string[] | null
          status: string
          timezone: string
          title: string | null
          updated_at: string
          user_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "consultation_providers"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_guide_analytics: {
        Args: Record<PropertyKey, never>
        Returns: {
          guide_name: string
          guide_path: string
          month: string
          total_views: number
          unique_sessions: number
          unique_users: number
        }[]
      }
      get_member_engagement: {
        Args: { p_weeks?: number }
        Returns: {
          active_members: number
          exercises_completed: number
          exercises_started: number
          forum_replies: number
          forum_threads: number
          guides_completed: number
          guides_started: number
          members_visited: number
          new_members: number
          paths_chosen: number
          week_start: string
          worksheets_edited: number
        }[]
      }
      get_member_engagement_breakdown: {
        Args: { p_days?: number }
        Returns: {
          completed: number
          label: string
          section: string
          started: number
        }[]
      }
      get_my_consultation_provider: {
        Args: { _user_id?: string }
        Returns: {
          bio: string | null
          created_at: string
          full_name: string
          id: string
          notification_email: string | null
          paypal_email: string
          photo_url: string | null
          session_duration_minutes: number
          session_rate: number
          specialties: string[] | null
          status: string
          timezone: string
          title: string | null
          updated_at: string
          user_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "consultation_providers"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_my_provider_submissions: {
        Args: Record<PropertyKey, never>
        Returns: {
          accepts_mat_residents: boolean | null
          address: string | null
          adolescent_services: boolean | null
          also_provides_outpatient: boolean | null
          also_provides_sober_living: boolean | null
          awake_staff_24_7: boolean | null
          case_management_services: boolean | null
          category: string
          chores_required: boolean | null
          cip_certified: boolean | null
          city: string | null
          co_occurring_diagnoses: string[] | null
          cost: string | null
          created_at: string | null
          curfew_time: string | null
          daily_companion_fee: string | null
          description_of_services: string | null
          detox_available: boolean | null
          detox_only_services: boolean | null
          email: string
          facebook_url: string | null
          faith_based_services: boolean | null
          gender_specific_treatment: string[] | null
          has_valid_passport: boolean | null
          hourly_coaching_rate: string | null
          hourly_coaching_sessions: boolean | null
          house_meetings_per_week: number | null
          id: string
          in_person_companion_work: boolean | null
          instagram_url: string | null
          insurances_accepted: string[] | null
          intervention_modalities: string[] | null
          items_included_in_cost: string[] | null
          job_assistance_provided: boolean | null
          languages_spoken: string[] | null
          legal_assistance_types: string[] | null
          length_of_services: string | null
          lgbt_supportive: boolean | null
          license_current_good_standing: boolean | null
          logo_url: string | null
          mandatory_curfew: boolean | null
          mandatory_house_meetings: boolean | null
          medication_administration: string | null
          military_first_responder_care: boolean | null
          minimum_time_since_last_use: string | null
          parent_submission_id: string | null
          phone_number: string
          provider_name: string
          recovery_fellowships: string[] | null
          required_meetings_per_week: string | null
          residents_expected_to_work: boolean | null
          sliding_scale_available: boolean | null
          state: string | null
          status: string | null
          submitted_by: string | null
          substance_use_disorder_experience: boolean | null
          telehealth_available: boolean | null
          therapeutic_modalities: string[] | null
          tiktok_url: string | null
          total_treatment_beds: number | null
          travel_expenses_included: boolean | null
          updated_at: string | null
          website: string | null
          works_internationally: boolean | null
          works_nationally: boolean | null
          year_started: number | null
          youtube_url: string | null
          zip_code: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "provider_submissions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_my_provider_subscriptions_with_provider: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["CompositeTypes"]["provider_subscription_with_provider"][]
        SetofOptions: {
          from: "*"
          to: "provider_subscription_with_provider"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_poll_by_token: {
        Args: { _token: string }
        Returns: {
          closed_at: string
          current_choice: number
          meeting_date: string
          option_1_count: number
          option_1_label: string
          option_2_count: number
          option_2_label: string
          poll_id: string
          question: string
          recipient_name: string
          title: string
          total_votes: number
          voted_at: string
        }[]
      }
      get_promo_remaining: { Args: { promo_code: string }; Returns: number }
      get_provider_click_analytics_admin: {
        Args: Record<PropertyKey, never>
        Returns: {
          card_views: number | null
          category: string | null
          city: string | null
          clicks_last_30_days: number | null
          clicks_last_7_days: number | null
          email_clicks: number | null
          first_click: string | null
          last_click: string | null
          phone_clicks: number | null
          provider_id: string | null
          provider_name: string | null
          state: string | null
          total_clicks: number | null
          unique_visitors: number | null
          website_clicks: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "provider_click_analytics"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_provider_submissions_admin: {
        Args: Record<PropertyKey, never>
        Returns: {
          accepts_mat_residents: boolean | null
          address: string | null
          adolescent_services: boolean | null
          also_provides_outpatient: boolean | null
          also_provides_sober_living: boolean | null
          awake_staff_24_7: boolean | null
          case_management_services: boolean | null
          category: string
          chores_required: boolean | null
          cip_certified: boolean | null
          city: string | null
          co_occurring_diagnoses: string[] | null
          cost: string | null
          created_at: string | null
          curfew_time: string | null
          daily_companion_fee: string | null
          description_of_services: string | null
          detox_available: boolean | null
          detox_only_services: boolean | null
          email: string
          facebook_url: string | null
          faith_based_services: boolean | null
          gender_specific_treatment: string[] | null
          has_valid_passport: boolean | null
          hourly_coaching_rate: string | null
          hourly_coaching_sessions: boolean | null
          house_meetings_per_week: number | null
          id: string
          in_person_companion_work: boolean | null
          instagram_url: string | null
          insurances_accepted: string[] | null
          intervention_modalities: string[] | null
          items_included_in_cost: string[] | null
          job_assistance_provided: boolean | null
          languages_spoken: string[] | null
          legal_assistance_types: string[] | null
          length_of_services: string | null
          lgbt_supportive: boolean | null
          license_current_good_standing: boolean | null
          logo_url: string | null
          mandatory_curfew: boolean | null
          mandatory_house_meetings: boolean | null
          medication_administration: string | null
          military_first_responder_care: boolean | null
          minimum_time_since_last_use: string | null
          parent_submission_id: string | null
          phone_number: string
          provider_name: string
          recovery_fellowships: string[] | null
          required_meetings_per_week: string | null
          residents_expected_to_work: boolean | null
          sliding_scale_available: boolean | null
          state: string | null
          status: string | null
          submitted_by: string | null
          substance_use_disorder_experience: boolean | null
          telehealth_available: boolean | null
          therapeutic_modalities: string[] | null
          tiktok_url: string | null
          total_treatment_beds: number | null
          travel_expenses_included: boolean | null
          updated_at: string | null
          website: string | null
          works_internationally: boolean | null
          works_nationally: boolean | null
          year_started: number | null
          youtube_url: string | null
          zip_code: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "provider_submissions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_provider_subscriptions_with_provider_admin: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["CompositeTypes"]["provider_subscription_with_provider"][]
        SetofOptions: {
          from: "*"
          to: "provider_subscription_with_provider"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_public_profiles: {
        Args: { _user_ids: string[] }
        Returns: {
          first_name: string
          id: string
          last_name: string
          username: string
        }[]
      }
      get_user_last_sign_in: {
        Args: { _user_ids: string[] }
        Returns: {
          created_at: string
          last_sign_in_at: string
          user_id: string
        }[]
      }
      has_active_provider_subscription: {
        Args: { _provider_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_active_family_member: { Args: { _user_id: string }; Returns: boolean }
      is_email_meeting_blocked: { Args: { _email: string }; Returns: boolean }
      is_forum_post_author: { Args: { _post_id: string }; Returns: boolean }
      is_forum_staff: { Args: { _user_id: string }; Returns: boolean }
      is_meeting_blocked: {
        Args: { _email: string; _name: string }
        Returns: boolean
      }
      monday_notification_context: {
        Args: { _registration_id: string }
        Returns: Json
      }
      monday_notification_status: {
        Args: { _acknowledge?: boolean; _revision: string }
        Returns: Json
      }
      outbox_payload_matches: {
        Args: { a: Json; b: Json; keys: string[] }
        Returns: boolean
      }
      queue_family_squares_kiosk_followup: {
        Args: { _registration_id: string }
        Returns: undefined
      }
      release_app_payment_outbox_lease: {
        Args: {
          p_attempt_count: number
          p_delivered: boolean
          p_id: string
          p_last_error: string
          p_last_response_status: number
          p_lease_id: string
          p_next_attempt_at: string
        }
        Returns: boolean
      }
      roadmap_assessment_exists: {
        Args: { _assessment_id: string }
        Returns: boolean
      }
      safe_jsonb_int: { Args: { j: Json; k: string }; Returns: number }
      search_forum_members: {
        Args: { _query: string }
        Returns: {
          id: string
          username: string
        }[]
      }
      send_member_welcome_if_due: {
        Args: { _only_if_joined_before_confirming?: boolean; _user_id: string }
        Returns: boolean
      }
      update_abandoned_booking: {
        Args: {
          _client_email: string
          _client_name: string
          _client_phone: string
          _completed?: boolean
          _edit_token: string
          _id: string
          _last_step: number
          _plan_type: string
          _provider_id: string
          _provider_name: string
          _selected_date: string
          _selected_time: string
        }
        Returns: undefined
      }
      use_promo_code: { Args: { promo_code: string }; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "user" | "moderator"
    }
    CompositeTypes: {
      provider_subscription_with_provider: {
        id: string | null
        user_id: string | null
        provider_submission_id: string | null
        paypal_subscription_id: string | null
        plan_type: string | null
        status: string | null
        amount: number | null
        start_date: string | null
        next_billing_date: string | null
        created_at: string | null
        updated_at: string | null
        provider_name: string | null
      }
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user", "moderator"],
    },
  },
} as const
