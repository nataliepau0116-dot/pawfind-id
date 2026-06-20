export type Pet = {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  photo_url: string | null;
  breed: string | null;
  sex: string | null;
  age: string | null;
  color: string | null;
  last_seen_area: string | null;
  about: string | null;
  medical_notes: string | null;
  owner_name: string | null;
  whatsapp: string | null;
  phone: string | null;
  is_lost: boolean;
  lost_message: string | null;
  created_at: string;
  updated_at: string;
};

export type PetFormState = {
  message?: string;
};
