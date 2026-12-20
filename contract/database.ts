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
    PostgrestVersion: "14.18"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      admin_pin: {
        Row: {
          id: boolean
          pin_hash: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          id?: boolean
          pin_hash: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: boolean
          pin_hash?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      admin_pin_attempts: {
        Row: {
          at: string
          user_id: string
        }
        Insert: {
          at?: string
          user_id: string
        }
        Update: {
          at?: string
          user_id?: string
        }
        Relationships: []
      }
      cash_closes: {
        Row: {
          branch: string
          card: number
          cash_counted: number | null
          cliq: number
          closed_at: string | null
          closed_by: string | null
          closed_by_name: string | null
          corrected_at: string | null
          corrected_by: string | null
          correction_note: string | null
          day: string
          drawer_left: number
          drawer_start: number
          expected: number | null
          id: string
          note: string | null
          opened_at: string
          opened_by: string | null
          opened_by_name: string | null
          orders: number
          reopened_at: string | null
          status: string
        }
        Insert: {
          branch?: string
          card?: number
          cash_counted?: number | null
          cliq?: number
          closed_at?: string | null
          closed_by?: string | null
          closed_by_name?: string | null
          corrected_at?: string | null
          corrected_by?: string | null
          correction_note?: string | null
          day: string
          drawer_left?: number
          drawer_start: number
          expected?: number | null
          id?: string
          note?: string | null
          opened_at?: string
          opened_by?: string | null
          opened_by_name?: string | null
          orders?: number
          reopened_at?: string | null
          status?: string
        }
        Update: {
          branch?: string
          card?: number
          cash_counted?: number | null
          cliq?: number
          closed_at?: string | null
          closed_by?: string | null
          closed_by_name?: string | null
          corrected_at?: string | null
          corrected_by?: string | null
          correction_note?: string | null
          day?: string
          drawer_left?: number
          drawer_start?: number
          expected?: number | null
          id?: string
          note?: string | null
          opened_at?: string
          opened_by?: string | null
          opened_by_name?: string | null
          orders?: number
          reopened_at?: string | null
          status?: string
        }
        Relationships: []
      }
      cash_events: {
        Row: {
          at: string
          branch: string
          by_name: string | null
          by_user: string | null
          day: string
          event: string
          id: number
          note: string | null
        }
        Insert: {
          at?: string
          branch: string
          by_name?: string | null
          by_user?: string | null
          day: string
          event: string
          id?: never
          note?: string | null
        }
        Update: {
          at?: string
          branch?: string
          by_name?: string | null
          by_user?: string | null
          day?: string
          event?: string
          id?: never
          note?: string | null
        }
        Relationships: []
      }
      cash_moves: {
        Row: {
          amount: number
          branch: string
          category: string | null
          close_id: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          day: string
          id: string
          kind: string
          note: string | null
          updated_at: string
        }
        Insert: {
          amount: number
          branch?: string
          category?: string | null
          close_id?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          day?: string
          id?: string
          kind: string
          note?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          branch?: string
          category?: string | null
          close_id?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          day?: string
          id?: string
          kind?: string
          note?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_moves_close_id_fkey"
            columns: ["close_id"]
            isOneToOne: false
            referencedRelation: "cash_close_report"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_moves_close_id_fkey"
            columns: ["close_id"]
            isOneToOne: false
            referencedRelation: "cash_closes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_moves_close_id_fkey"
            columns: ["close_id"]
            isOneToOne: false
            referencedRelation: "cash_days"
            referencedColumns: ["close_id"]
          },
        ]
      }
      cash_state: {
        Row: {
          branch: string
          day: string | null
          state: string | null
          tracking_from: string | null
          updated_at: string
        }
        Insert: {
          branch: string
          day?: string | null
          state?: string | null
          tracking_from?: string | null
          updated_at?: string
        }
        Update: {
          branch?: string
          day?: string | null
          state?: string | null
          tracking_from?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      cost_history: {
        Row: {
          changed_at: string
          data: Json | null
          day: string
          row_id: string
          tbl: string
        }
        Insert: {
          changed_at?: string
          data?: Json | null
          day: string
          row_id: string
          tbl: string
        }
        Update: {
          changed_at?: string
          data?: Json | null
          day?: string
          row_id?: string
          tbl?: string
        }
        Relationships: []
      }
      counter_screen: {
        Row: {
          cart: Json
          id: string
          order_id: string | null
          phone: string | null
          phone_from: string | null
          self_busy_until: string | null
          state: string
          takeover_until: string | null
          updated_at: string
        }
        Insert: {
          cart?: Json
          id?: string
          order_id?: string | null
          phone?: string | null
          phone_from?: string | null
          self_busy_until?: string | null
          state?: string
          takeover_until?: string | null
          updated_at?: string
        }
        Update: {
          cart?: Json
          id?: string
          order_id?: string | null
          phone?: string | null
          phone_from?: string | null
          self_busy_until?: string | null
          state?: string
          takeover_until?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "counter_screen_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          celebrated: string[]
          created_at: string
          id: string
          name: string | null
          phone: string
          points: number
          updated_at: string
        }
        Insert: {
          celebrated?: string[]
          created_at?: string
          id?: string
          name?: string | null
          phone: string
          points?: number
          updated_at?: string
        }
        Update: {
          celebrated?: string[]
          created_at?: string
          id?: string
          name?: string | null
          phone?: string
          points?: number
          updated_at?: string
        }
        Relationships: []
      }
      delivery_apps: {
        Row: {
          active: boolean
          app: string
          commission_pct: number
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          app: string
          commission_pct?: number
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          app?: string
          commission_pct?: number
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount: number
          branch: string
          category: string
          created_at: string
          created_by: string | null
          day: string
          id: string
          note: string | null
        }
        Insert: {
          amount: number
          branch?: string
          category: string
          created_at?: string
          created_by?: string | null
          day?: string
          id?: string
          note?: string | null
        }
        Update: {
          amount?: number
          branch?: string
          category?: string
          created_at?: string
          created_by?: string | null
          day?: string
          id?: string
          note?: string | null
        }
        Relationships: []
      }
      finance_settings: {
        Row: {
          days_open_month: number
          days_open_week: number
          id: string
          round_to: number
          updated_at: string
        }
        Insert: {
          days_open_month?: number
          days_open_week?: number
          id?: string
          round_to?: number
          updated_at?: string
        }
        Update: {
          days_open_month?: number
          days_open_week?: number
          id?: string
          round_to?: number
          updated_at?: string
        }
        Relationships: []
      }
      ingredients: {
        Row: {
          active: boolean
          id: string
          mode: string
          name: string
          note: string | null
          pack_qty: number | null
          piece_size: number | null
          piece_unit: string | null
          price: number
          unit: string | null
          updated_at: string
          weekly_item_id: string | null
          weekly_units_estimate: number | null
        }
        Insert: {
          active?: boolean
          id?: string
          mode?: string
          name: string
          note?: string | null
          pack_qty?: number | null
          piece_size?: number | null
          piece_unit?: string | null
          price: number
          unit?: string | null
          updated_at?: string
          weekly_item_id?: string | null
          weekly_units_estimate?: number | null
        }
        Update: {
          active?: boolean
          id?: string
          mode?: string
          name?: string
          note?: string | null
          pack_qty?: number | null
          piece_size?: number | null
          piece_unit?: string | null
          price?: number
          unit?: string | null
          updated_at?: string
          weekly_item_id?: string | null
          weekly_units_estimate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ingredients_weekly_item_id_fkey"
            columns: ["weekly_item_id"]
            isOneToOne: false
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "ingredients_weekly_item_id_fkey"
            columns: ["weekly_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
        ]
      }
      kitchen_screen: {
        Row: {
          fullscreen: boolean
          id: string
          lang: string
          reload_at: string | null
          signout_at: string | null
          theme: string
          updated_at: string
        }
        Insert: {
          fullscreen?: boolean
          id?: string
          lang?: string
          reload_at?: string | null
          signout_at?: string | null
          theme?: string
          updated_at?: string
        }
        Update: {
          fullscreen?: boolean
          id?: string
          lang?: string
          reload_at?: string | null
          signout_at?: string | null
          theme?: string
          updated_at?: string
        }
        Relationships: []
      }
      legacy_daily_stats: {
        Row: {
          day: string
          drinks: number | null
          fries: number | null
          imported_at: string
          notes: string | null
          orders: number | null
          revenue: number | null
          sauces: number | null
          source: string
          student_offers: number | null
          waffles: number | null
        }
        Insert: {
          day: string
          drinks?: number | null
          fries?: number | null
          imported_at?: string
          notes?: string | null
          orders?: number | null
          revenue?: number | null
          sauces?: number | null
          source: string
          student_offers?: number | null
          waffles?: number | null
        }
        Update: {
          day?: string
          drinks?: number | null
          fries?: number | null
          imported_at?: string
          notes?: string | null
          orders?: number | null
          revenue?: number | null
          sauces?: number | null
          source?: string
          student_offers?: number | null
          waffles?: number | null
        }
        Relationships: []
      }
      menu_categories: {
        Row: {
          id: string
          name: string
          slug: string
          sort: number
          translations: Json
        }
        Insert: {
          id?: string
          name: string
          slug: string
          sort?: number
          translations?: Json
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          sort?: number
          translations?: Json
        }
        Relationships: []
      }
      menu_item_components: {
        Row: {
          component_id: string
          item_id: string
          locked_groups: string[]
          preset: Json
          qty: number
        }
        Insert: {
          component_id: string
          item_id: string
          locked_groups?: string[]
          preset?: Json
          qty?: number
        }
        Update: {
          component_id?: string
          item_id?: string
          locked_groups?: string[]
          preset?: Json
          qty?: number
        }
        Relationships: [
          {
            foreignKeyName: "menu_item_components_component_id_fkey"
            columns: ["component_id"]
            isOneToOne: false
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "menu_item_components_component_id_fkey"
            columns: ["component_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_item_components_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "menu_item_components_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_items: {
        Row: {
          active: boolean
          blurb: string | null
          category_id: string
          channel: string
          config: Database["public"]["Enums"]["menu_config"]
          description: string | null
          display_price: number | null
          display_prices: number[]
          id: string
          image_path: string | null
          kind: string
          line_name: string | null
          name: string
          points: number
          price: number
          reward_cost: number | null
          slug: string
          sort: number
          stock_key: string
          tags: string[]
          translations: Json
        }
        Insert: {
          active?: boolean
          blurb?: string | null
          category_id: string
          channel?: string
          config?: Database["public"]["Enums"]["menu_config"]
          description?: string | null
          display_price?: number | null
          display_prices?: number[]
          id?: string
          image_path?: string | null
          kind: string
          line_name?: string | null
          name: string
          points?: number
          price: number
          reward_cost?: number | null
          slug: string
          sort?: number
          stock_key: string
          tags?: string[]
          translations?: Json
        }
        Update: {
          active?: boolean
          blurb?: string | null
          category_id?: string
          channel?: string
          config?: Database["public"]["Enums"]["menu_config"]
          description?: string | null
          display_price?: number | null
          display_prices?: number[]
          id?: string
          image_path?: string | null
          kind?: string
          line_name?: string | null
          name?: string
          points?: number
          price?: number
          reward_cost?: number | null
          slug?: string
          sort?: number
          stock_key?: string
          tags?: string[]
          translations?: Json
        }
        Relationships: [
          {
            foreignKeyName: "menu_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "menu_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_modifiers: {
        Row: {
          active: boolean
          group: Database["public"]["Enums"]["modifier_group"]
          id: string
          name: string
          price: number
          sort: number
          stock_key: string
          translations: Json
        }
        Insert: {
          active?: boolean
          group: Database["public"]["Enums"]["modifier_group"]
          id?: string
          name: string
          price?: number
          sort?: number
          stock_key?: string
          translations?: Json
        }
        Update: {
          active?: boolean
          group?: Database["public"]["Enums"]["modifier_group"]
          id?: string
          name?: string
          price?: number
          sort?: number
          stock_key?: string
          translations?: Json
        }
        Relationships: []
      }
      menu_option_groups: {
        Row: {
          active: boolean
          extra_price: number
          free_count: number
          free_count_by_group: string | null
          id: string
          item_id: string
          max_picks: number
          name: string
          parent_group_id: string | null
          pick: Database["public"]["Enums"]["pick_mode"]
          price_mode: Database["public"]["Enums"]["price_mode"]
          required: boolean
          sort: number
          translations: Json
        }
        Insert: {
          active?: boolean
          extra_price?: number
          free_count?: number
          free_count_by_group?: string | null
          id?: string
          item_id: string
          max_picks?: number
          name: string
          parent_group_id?: string | null
          pick?: Database["public"]["Enums"]["pick_mode"]
          price_mode?: Database["public"]["Enums"]["price_mode"]
          required?: boolean
          sort?: number
          translations?: Json
        }
        Update: {
          active?: boolean
          extra_price?: number
          free_count?: number
          free_count_by_group?: string | null
          id?: string
          item_id?: string
          max_picks?: number
          name?: string
          parent_group_id?: string | null
          pick?: Database["public"]["Enums"]["pick_mode"]
          price_mode?: Database["public"]["Enums"]["price_mode"]
          required?: boolean
          sort?: number
          translations?: Json
        }
        Relationships: [
          {
            foreignKeyName: "menu_option_groups_free_count_by_group_fkey"
            columns: ["free_count_by_group"]
            isOneToOne: false
            referencedRelation: "menu_option_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_option_groups_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "menu_option_groups_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_option_groups_parent_group_id_fkey"
            columns: ["parent_group_id"]
            isOneToOne: false
            referencedRelation: "menu_option_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_options: {
        Row: {
          active: boolean
          exclusive: boolean
          free_count: number | null
          group_id: string
          id: string
          is_default: boolean
          name: string
          points: number
          price: number | null
          sort: number
          stock_key: string | null
          translations: Json
        }
        Insert: {
          active?: boolean
          exclusive?: boolean
          free_count?: number | null
          group_id: string
          id?: string
          is_default?: boolean
          name: string
          points?: number
          price?: number | null
          sort?: number
          stock_key?: string | null
          translations?: Json
        }
        Update: {
          active?: boolean
          exclusive?: boolean
          free_count?: number | null
          group_id?: string
          id?: string
          is_default?: boolean
          name?: string
          points?: number
          price?: number | null
          sort?: number
          stock_key?: string | null
          translations?: Json
        }
        Relationships: [
          {
            foreignKeyName: "menu_options_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "menu_option_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_recipes: {
        Row: {
          created_at: string
          id: string
          menu_item_id: string | null
          menu_option_id: string | null
          portions: number
          recipe_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          menu_item_id?: string | null
          menu_option_id?: string | null
          portions?: number
          recipe_id: string
        }
        Update: {
          created_at?: string
          id?: string
          menu_item_id?: string | null
          menu_option_id?: string | null
          portions?: number
          recipe_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "menu_recipes_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: true
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "menu_recipes_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: true
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_recipes_menu_option_id_fkey"
            columns: ["menu_option_id"]
            isOneToOne: true
            referencedRelation: "menu_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_recipes_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_costs: {
        Row: {
          active: boolean
          amount: number
          branch: string
          category: string | null
          created_at: string
          id: string
          kind: string
          name: string
          period: string
          sort: number
        }
        Insert: {
          active?: boolean
          amount: number
          branch?: string
          category?: string | null
          created_at?: string
          id?: string
          kind?: string
          name: string
          period?: string
          sort?: number
        }
        Update: {
          active?: boolean
          amount?: number
          branch?: string
          category?: string | null
          created_at?: string
          id?: string
          kind?: string
          name?: string
          period?: string
          sort?: number
        }
        Relationships: []
      }
      order_day_counters: {
        Row: {
          day_key: string
          last_num: number
        }
        Insert: {
          day_key: string
          last_num: number
        }
        Update: {
          day_key?: string
          last_num?: number
        }
        Relationships: []
      }
      order_entry_lock: {
        Row: {
          app: string | null
          device: string | null
          id: string
          seen_at: string | null
          user_id: string | null
        }
        Insert: {
          app?: string | null
          device?: string | null
          id?: string
          seen_at?: string | null
          user_id?: string | null
        }
        Update: {
          app?: string | null
          device?: string | null
          id?: string
          seen_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      order_lines: {
        Row: {
          components: Json
          gift: boolean
          gift_base: number | null
          gift_unit: number | null
          given: number
          id: string
          kind: string
          menu_item_id: string | null
          mods: string[]
          name: string
          order_id: string
          points: number
          qty: number
          reward_cost: number | null
          selections: Json
          sort: number
          unit: number
        }
        Insert: {
          components?: Json
          gift?: boolean
          gift_base?: number | null
          gift_unit?: number | null
          given?: number
          id?: string
          kind: string
          menu_item_id?: string | null
          mods?: string[]
          name: string
          order_id: string
          points?: number
          qty: number
          reward_cost?: number | null
          selections?: Json
          sort?: number
          unit: number
        }
        Update: {
          components?: Json
          gift?: boolean
          gift_base?: number | null
          gift_unit?: number | null
          given?: number
          id?: string
          kind?: string
          menu_item_id?: string | null
          mods?: string[]
          name?: string
          order_id?: string
          points?: number
          qty?: number
          reward_cost?: number | null
          selections?: Json
          sort?: number
          unit?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_lines_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "order_lines_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_status_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          from_status: Database["public"]["Enums"]["order_status"] | null
          id: number
          order_id: string
          to_status: Database["public"]["Enums"]["order_status"]
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database["public"]["Enums"]["order_status"] | null
          id?: never
          order_id: string
          to_status: Database["public"]["Enums"]["order_status"]
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database["public"]["Enums"]["order_status"] | null
          id?: never
          order_id?: string
          to_status?: Database["public"]["Enums"]["order_status"]
        }
        Relationships: [
          {
            foreignKeyName: "order_status_history_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          cancelled_at: string | null
          cash_part: number | null
          completed_at: string | null
          created_at: string
          customer_id: string | null
          day_key: string
          delivery: string | null
          edited_at: string | null
          id: string
          num: number
          paid: boolean
          paid_at: string | null
          pay: Database["public"]["Enums"]["payment_method"]
          phone: string | null
          ready_sent_at: string | null
          received_msg: string | null
          seq: number
          source: Database["public"]["Enums"]["order_source"]
          status: Database["public"]["Enums"]["order_status"]
          total: number
          updated_at: string
        }
        Insert: {
          cancelled_at?: string | null
          cash_part?: number | null
          completed_at?: string | null
          created_at?: string
          customer_id?: string | null
          day_key: string
          delivery?: string | null
          edited_at?: string | null
          id?: string
          num: number
          paid?: boolean
          paid_at?: string | null
          pay: Database["public"]["Enums"]["payment_method"]
          phone?: string | null
          ready_sent_at?: string | null
          received_msg?: string | null
          seq: number
          source: Database["public"]["Enums"]["order_source"]
          status?: Database["public"]["Enums"]["order_status"]
          total?: number
          updated_at?: string
        }
        Update: {
          cancelled_at?: string | null
          cash_part?: number | null
          completed_at?: string | null
          created_at?: string
          customer_id?: string | null
          day_key?: string
          delivery?: string | null
          edited_at?: string | null
          id?: string
          num?: number
          paid?: boolean
          paid_at?: string | null
          pay?: Database["public"]["Enums"]["payment_method"]
          phone?: string | null
          ready_sent_at?: string | null
          received_msg?: string | null
          seq?: number
          source?: Database["public"]["Enums"]["order_source"]
          status?: Database["public"]["Enums"]["order_status"]
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customer_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_costs: {
        Row: {
          complete: boolean
          computed_at: string
          per_portion: number
          portions: number
          recipe_id: string
          recommended: number
          with_waste: number
        }
        Insert: {
          complete: boolean
          computed_at?: string
          per_portion: number
          portions: number
          recipe_id: string
          recommended: number
          with_waste: number
        }
        Update: {
          complete?: boolean
          computed_at?: string
          per_portion?: number
          portions?: number
          recipe_id?: string
          recommended?: number
          with_waste?: number
        }
        Relationships: [
          {
            foreignKeyName: "recipe_costs_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: true
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_lines: {
        Row: {
          amount: number
          id: string
          ingredient_id: string | null
          recipe_id: string
          sort: number
          sub_recipe_id: string | null
          unit: string | null
        }
        Insert: {
          amount: number
          id?: string
          ingredient_id?: string | null
          recipe_id: string
          sort?: number
          sub_recipe_id?: string | null
          unit?: string | null
        }
        Update: {
          amount?: number
          id?: string
          ingredient_id?: string | null
          recipe_id?: string
          sort?: number
          sub_recipe_id?: string | null
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recipe_lines_ingredient_id_fkey"
            columns: ["ingredient_id"]
            isOneToOne: false
            referencedRelation: "ingredients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_lines_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_lines_sub_recipe_id_fkey"
            columns: ["sub_recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipes: {
        Row: {
          id: string
          menu_item_id: string | null
          menu_option_id: string | null
          multiplier: number
          name: string
          note: string | null
          portion_size: number | null
          portion_unit: string | null
          size_unit: string | null
          updated_at: string
          waste_pct: number
          yield: number
        }
        Insert: {
          id?: string
          menu_item_id?: string | null
          menu_option_id?: string | null
          multiplier?: number
          name: string
          note?: string | null
          portion_size?: number | null
          portion_unit?: string | null
          size_unit?: string | null
          updated_at?: string
          waste_pct?: number
          yield?: number
        }
        Update: {
          id?: string
          menu_item_id?: string | null
          menu_option_id?: string | null
          multiplier?: number
          name?: string
          note?: string | null
          portion_size?: number | null
          portion_unit?: string | null
          size_unit?: string | null
          updated_at?: string
          waste_pct?: number
          yield?: number
        }
        Relationships: [
          {
            foreignKeyName: "recipes_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: true
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "recipes_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: true
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipes_menu_option_id_fkey"
            columns: ["menu_option_id"]
            isOneToOne: true
            referencedRelation: "menu_options"
            referencedColumns: ["id"]
          },
        ]
      }
      settings: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      social_daily: {
        Row: {
          account_id: string
          breakdown: string
          collected_at: string
          day: string
          metric: string
          platform: string
          value: number
        }
        Insert: {
          account_id: string
          breakdown?: string
          collected_at?: string
          day: string
          metric: string
          platform: string
          value: number
        }
        Update: {
          account_id?: string
          breakdown?: string
          collected_at?: string
          day?: string
          metric?: string
          platform?: string
          value?: number
        }
        Relationships: []
      }
      social_media: {
        Row: {
          account_id: string
          caption: string | null
          first_seen: string
          media_id: string
          media_type: string | null
          permalink: string | null
          platform: string
          posted_at: string | null
          product_type: string | null
          updated_at: string
        }
        Insert: {
          account_id: string
          caption?: string | null
          first_seen?: string
          media_id: string
          media_type?: string | null
          permalink?: string | null
          platform?: string
          posted_at?: string | null
          product_type?: string | null
          updated_at?: string
        }
        Update: {
          account_id?: string
          caption?: string | null
          first_seen?: string
          media_id?: string
          media_type?: string | null
          permalink?: string | null
          platform?: string
          posted_at?: string | null
          product_type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      social_media_stats: {
        Row: {
          collected_at: string
          day: string
          media_id: string
          metric: string
          value: number
        }
        Insert: {
          collected_at?: string
          day: string
          media_id: string
          metric: string
          value: number
        }
        Update: {
          collected_at?: string
          day?: string
          media_id?: string
          metric?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "social_media_stats_media_id_fkey"
            columns: ["media_id"]
            isOneToOne: false
            referencedRelation: "social_media"
            referencedColumns: ["media_id"]
          },
        ]
      }
      social_raw: {
        Row: {
          account_id: string
          collected_at: string
          data: Json
          day: string
          metric: string
          platform: string
        }
        Insert: {
          account_id: string
          collected_at?: string
          data: Json
          day: string
          metric: string
          platform: string
        }
        Update: {
          account_id?: string
          collected_at?: string
          data?: Json
          day?: string
          metric?: string
          platform?: string
        }
        Relationships: []
      }
      social_runs: {
        Row: {
          counts: Json | null
          day: string
          errors: Json | null
          finished_at: string | null
          ok: boolean | null
          started_at: string
        }
        Insert: {
          counts?: Json | null
          day: string
          errors?: Json | null
          finished_at?: string | null
          ok?: boolean | null
          started_at?: string
        }
        Update: {
          counts?: Json | null
          day?: string
          errors?: Json | null
          finished_at?: string | null
          ok?: boolean | null
          started_at?: string
        }
        Relationships: []
      }
      stock: {
        Row: {
          key: string
          out: boolean
          updated_at: string
        }
        Insert: {
          key: string
          out?: boolean
          updated_at?: string
        }
        Update: {
          key?: string
          out?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      supplies: {
        Row: {
          active: boolean
          id: string
          kind: string
          name: string
          note: string | null
          pack_qty: number
          period: string | null
          price: number
          unit: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          id?: string
          kind?: string
          name: string
          note?: string | null
          pack_qty: number
          period?: string | null
          price: number
          unit: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          id?: string
          kind?: string
          name?: string
          note?: string | null
          pack_qty?: number
          period?: string | null
          price?: number
          unit?: string
          updated_at?: string
        }
        Relationships: []
      }
      supply_uses: {
        Row: {
          id: string
          menu_item_id: string | null
          menu_option_id: string | null
          qty: number
          supply_id: string
          unit: string
        }
        Insert: {
          id?: string
          menu_item_id?: string | null
          menu_option_id?: string | null
          qty: number
          supply_id: string
          unit: string
        }
        Update: {
          id?: string
          menu_item_id?: string | null
          menu_option_id?: string | null
          qty?: number
          supply_id?: string
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "supply_uses_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "supply_uses_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supply_uses_menu_option_id_fkey"
            columns: ["menu_option_id"]
            isOneToOne: false
            referencedRelation: "menu_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supply_uses_supply_id_fkey"
            columns: ["supply_id"]
            isOneToOne: false
            referencedRelation: "supplies"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_auto_replies: {
        Row: {
          phone: string
          replied_at: string
        }
        Insert: {
          phone: string
          replied_at?: string
        }
        Update: {
          phone?: string
          replied_at?: string
        }
        Relationships: []
      }
      whatsapp_messages: {
        Row: {
          created_at: string
          error: string | null
          id: number
          kind: string
          order_id: string | null
          phone: string
          status: string
          wamid: string | null
        }
        Insert: {
          created_at?: string
          error?: string | null
          id?: never
          kind: string
          order_id?: string | null
          phone: string
          status: string
          wamid?: string | null
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: never
          kind?: string
          order_id?: string | null
          phone?: string
          status?: string
          wamid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_messages_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      cash_close_report: {
        Row: {
          actual: number | null
          branch: string | null
          card: number | null
          cash_counted: number | null
          cliq: number | null
          closed_at: string | null
          closed_by: string | null
          closed_by_name: string | null
          corrected_at: string | null
          corrected_by: string | null
          correction_note: string | null
          day: string | null
          difference: number | null
          drawer_left: number | null
          drawer_start: number | null
          expected: number | null
          id: string | null
          money_out: number | null
          money_out_expense: number | null
          money_out_personal: number | null
          note: string | null
          opened_at: string | null
          opened_by: string | null
          opened_by_name: string | null
          orders: number | null
          reopened_at: string | null
          status: string | null
          taken_home: number | null
        }
        Relationships: []
      }
      cash_days: {
        Row: {
          actual: number | null
          card: number | null
          cash_counted: number | null
          cliq: number | null
          close_id: string | null
          closed_at: string | null
          closed_by_name: string | null
          corrected_at: string | null
          correction_note: string | null
          day: string | null
          delivery_orders: number | null
          delivery_sales: number | null
          difference: number | null
          drawer_start: number | null
          expected: number | null
          money_out: number | null
          money_out_expense: number | null
          money_out_personal: number | null
          note: string | null
          opened_at: string | null
          opened_by_name: string | null
          orders: number | null
          reopened_at: string | null
          sales: number | null
          status: string | null
          taken_home: number | null
        }
        Relationships: []
      }
      customer_stats: {
        Row: {
          created_at: string | null
          id: string | null
          last_order_at: string | null
          last_order_day: string | null
          name: string | null
          orders: number | null
          phone: string | null
          points: number | null
          spent: number | null
        }
        Relationships: []
      }
      daily_payments: {
        Row: {
          day: string | null
          orders: number | null
          pay: Database["public"]["Enums"]["payment_method"] | null
          revenue: number | null
        }
        Relationships: []
      }
      daily_sauces: {
        Row: {
          day: string | null
          free: number | null
          paid: number | null
          taken: number | null
          unknown: number | null
        }
        Relationships: []
      }
      daily_stats: {
        Row: {
          day: string | null
          drinks: number | null
          fries: number | null
          notes: string | null
          orders: number | null
          revenue: number | null
          sauces: number | null
          source: string | null
          student_offers: number | null
          waffles: number | null
        }
        Relationships: []
      }
      expense_months: {
        Row: {
          amount: number | null
          branch: string | null
          category: string | null
          entries: number | null
          month: string | null
        }
        Relationships: []
      }
      item_sales: {
        Row: {
          category: string | null
          day: string | null
          gift: number | null
          kind: string | null
          menu_item_id: string | null
          name: string | null
          orders: number | null
          qty: number | null
          revenue: number | null
          reward: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_lines_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "order_lines_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_availability: {
        Row: {
          active: boolean | null
          component_out: boolean | null
          family_out: boolean | null
          item_id: string | null
          kind: string | null
          out: boolean | null
          out_components: string[] | null
          own_out: boolean | null
          slug: string | null
          stock_key: string | null
        }
        Relationships: []
      }
      option_sales: {
        Row: {
          component: string | null
          day: string | null
          gift_qty: number | null
          group_name: string | null
          item_name: string | null
          kind: string | null
          menu_item_id: string | null
          option: string | null
          paid_qty: number | null
          placement: string | null
          qty: number | null
          revenue: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_lines_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "order_lines_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
        ]
      }
      sauce_sales: {
        Row: {
          day: string | null
          free: number | null
          gift: number | null
          menu_item_id: string | null
          name: string | null
          paid: number | null
          qty: number | null
          revenue: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_lines_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_availability"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "order_lines_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      admin_pin_is_set: { Args: never; Returns: boolean }
      auth_role: { Args: never; Returns: string }
      business_day: { Args: { ts?: string }; Returns: string }
      business_day_start: { Args: { p_day?: string }; Returns: string }
      cash_day_open: {
        Args: { p_branch?: string; p_day: string }
        Returns: boolean
      }
      cash_day_state: { Args: { p_branch?: string }; Returns: Json }
      cash_tracking_from: { Args: { p_branch?: string }; Returns: string }
      check_admin_pin: { Args: { p_pin: string }; Returns: Json }
      check_points: { Args: { p_phone: string }; Returns: Json }
      claim_order_entry: {
        Args: { p_app: string; p_device: string; p_screen?: string }
        Returns: Json
      }
      claim_whatsapp_auto_reply: { Args: { p_phone: string }; Returns: boolean }
      close_cash_no_sales: {
        Args: { p_branch?: string; p_day?: string }
        Returns: Json
      }
      close_day: {
        Args: {
          p_branch?: string
          p_card: number
          p_cash: number
          p_cliq: number
          p_day?: string
          p_note?: string
          p_start?: number
        }
        Returns: Json
      }
      close_earlier_days: {
        Args: never
        Returns: {
          cancelled: number
          completed: number
        }[]
      }
      components_count: {
        Args: { p_components: Json; p_kinds: string[] }
        Returns: number
      }
      customer_points: { Args: { p_phone: string }; Returns: Json }
      get_order: { Args: { p_id: string }; Returns: Json }
      insert_order: {
        Args: { p_lines: Json; p_order: Json }
        Returns: {
          cancelled_at: string | null
          cash_part: number | null
          completed_at: string | null
          created_at: string
          customer_id: string | null
          day_key: string
          delivery: string | null
          edited_at: string | null
          id: string
          num: number
          paid: boolean
          paid_at: string | null
          pay: Database["public"]["Enums"]["payment_method"]
          phone: string | null
          ready_sent_at: string | null
          received_msg: string | null
          seq: number
          source: Database["public"]["Enums"]["order_source"]
          status: Database["public"]["Enums"]["order_status"]
          total: number
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      is_keypad: { Args: never; Returns: boolean }
      is_kitchen: { Args: never; Returns: boolean }
      is_owner: { Args: never; Returns: boolean }
      is_staff: { Args: never; Returns: boolean }
      is_staff_account: { Args: never; Returns: boolean }
      keypad_celebrate: { Args: { p_screen?: string }; Returns: string[] }
      keypad_phone: {
        Args: { p_phone: string; p_screen?: string }
        Returns: Json
      }
      keypad_points: { Args: { p_screen?: string }; Returns: Json }
      keypad_self_busy: {
        Args: { p_busy: boolean; p_screen?: string }
        Returns: string
      }
      line_components: {
        Args: { p_kind: string; p_menu_item_id: string }
        Returns: Json
      }
      menu_channel_for: { Args: { p_delivery: string }; Returns: string }
      menu_in_use: {
        Args: { p_item?: string; p_option?: string }
        Returns: boolean
      }
      menu_item_in_use: { Args: { p_item: string }; Returns: boolean }
      menu_option_in_use: { Args: { p_option: string }; Returns: boolean }
      next_order_num: { Args: never; Returns: number }
      open_day: { Args: { p_branch?: string; p_start: number }; Returns: Json }
      order_counts: { Args: { p_day?: string }; Returns: Json }
      order_counts_range: {
        Args: { p_from: string; p_to: string }
        Returns: {
          day: string
          new_customers: number
          numbers: number
          orders: number
          returning_customers: number
        }[]
      }
      order_num_start: { Args: never; Returns: number }
      ordering_open: { Args: { p_branch?: string }; Returns: boolean }
      points_of: {
        Args: {
          p_customer: string
          p_day?: string
          p_order?: string
          p_skip_line?: string
        }
        Returns: Json
      }
      qr_location_check: {
        Args: { p_lat: number; p_lng: number }
        Returns: Json
      }
      release_order_entry: {
        Args: { p_device: string; p_screen?: string }
        Returns: undefined
      }
      reopen_day: { Args: { p_branch?: string; p_day?: string }; Returns: Json }
      set_admin_pin: { Args: { p_pin: string }; Returns: undefined }
      set_qr_order: { Args: { p_on: boolean }; Returns: boolean }
      set_self_order: { Args: { p_on: boolean }; Returns: boolean }
      set_staff: {
        Args: {
          p_email: string
          p_name?: string
          p_name_ar?: string
          p_owner?: boolean
          p_role: string
        }
        Returns: undefined
      }
      set_user_role: {
        Args: { p_email: string; p_role: string }
        Returns: undefined
      }
      stock_key_in_use: { Args: { p_key: string }; Returns: boolean }
      sync_cash_state: {
        Args: { p_branch: string; p_day: string }
        Returns: undefined
      }
      takes_orders: { Args: never; Returns: boolean }
    }
    Enums: {
      menu_config: "none" | "sauces" | "tops"
      modifier_group: "sauce" | "topping"
      order_source: "counter" | "qr" | "kiosk"
      order_status: "pending" | "approved" | "completed" | "cancelled"
      payment_method: "Cash" | "Card" | "CliQ" | "Apple Pay"
      pick_mode: "one" | "many"
      price_mode: "add" | "replace"
    }
    CompositeTypes: {
      [_ in never]: never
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
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      menu_config: ["none", "sauces", "tops"],
      modifier_group: ["sauce", "topping"],
      order_source: ["counter", "qr", "kiosk"],
      order_status: ["pending", "approved", "completed", "cancelled"],
      payment_method: ["Cash", "Card", "CliQ", "Apple Pay"],
      pick_mode: ["one", "many"],
      price_mode: ["add", "replace"],
    },
  },
} as const
