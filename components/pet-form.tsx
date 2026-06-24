import { Save } from "lucide-react";
import { SubmitButton } from "@/components/submit-button";
import type { Pet } from "@/lib/types";

type PetFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  pet?: Pet;
};

export function PetForm({ action, pet }: PetFormProps) {
  return (
    <form action={action} className="panel p-5 sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label>
          <span className="field-label">Dog name</span>
          <input name="name" required defaultValue={pet?.name ?? ""} className="field-input" placeholder="Tempura" />
        </label>
        <label>
          <span className="field-label">Public URL slug</span>
          <input name="slug" required defaultValue={pet?.slug ?? ""} className="field-input" placeholder="tempura-jakarta" />
        </label>
        <label>
          <span className="field-label">Owner name for lost mode</span>
          <input name="owner_name" required defaultValue={pet?.owner_name ?? ""} className="field-input" placeholder="Nadia" />
        </label>
        <label>
          <span className="field-label">WhatsApp number for lost mode</span>
          <input name="whatsapp" defaultValue={pet?.whatsapp ?? ""} className="field-input" placeholder="0812 3456 7890" />
        </label>
        <label>
          <span className="field-label">Phone number for lost mode</span>
          <input name="phone" defaultValue={pet?.phone ?? ""} className="field-input" placeholder="0812 3456 7890" />
        </label>
        <label>
          <span className="field-label">Photo URL</span>
          <input name="photo_url" type="url" defaultValue={pet?.photo_url ?? ""} className="field-input" placeholder="https://..." />
        </label>
        <label>
          <span className="field-label">Breed</span>
          <input name="breed" defaultValue={pet?.breed ?? ""} className="field-input" placeholder="Golden Retriever" />
        </label>
        <label>
          <span className="field-label">Sex</span>
          <select name="sex" defaultValue={pet?.sex ?? ""} className="field-input">
            <option value="">Prefer not to say</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
          </select>
        </label>
        <label>
          <span className="field-label">Age</span>
          <input name="age" defaultValue={pet?.age ?? ""} className="field-input" placeholder="3 years" />
        </label>
        <label>
          <span className="field-label">Color / markings</span>
          <input name="color" defaultValue={pet?.color ?? ""} className="field-input" placeholder="Brown with white chest" />
        </label>
      </div>

      <div className="mt-5 grid gap-5">
        <label>
          <span className="field-label">Usual area or last seen area</span>
          <input
            name="last_seen_area"
            defaultValue={pet?.last_seen_area ?? ""}
            className="field-input"
            placeholder="Kemang, South Jakarta"
          />
        </label>
        <label>
          <span className="field-label">About this dog</span>
          <textarea
            name="about"
            defaultValue={pet?.about ?? ""}
            rows={4}
            className="field-input"
            placeholder="Friendly, nervous around motorcycles, loves chicken treats."
          />
        </label>
        <label>
          <span className="field-label">Medical notes</span>
          <textarea
            name="medical_notes"
            defaultValue={pet?.medical_notes ?? ""}
            rows={3}
            className="field-input"
            placeholder="Allergies, medication, vet notes, or leave blank."
          />
        </label>
      </div>

      <div className="mt-6 rounded-lg border border-coral/20 bg-coral/5 p-4">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="is_lost"
            defaultChecked={pet?.is_lost ?? false}
            className="mt-1 h-5 w-5 rounded border-ink/20 text-coral focus:ring-coral"
          />
          <span>
            <span className="block text-sm font-black text-ink">Mark as LOST</span>
            <span className="mt-1 block text-sm text-ink/60">The public QR page becomes an urgent recovery page.</span>
          </span>
        </label>
        <label className="mt-4 block">
          <span className="field-label">Lost message</span>
          <textarea
            name="lost_message"
            defaultValue={pet?.lost_message ?? ""}
            rows={3}
            className="field-input"
            placeholder="Please keep Tempura safe and contact me immediately. Reward available."
          />
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <SubmitButton pendingText="Saving profile...">
          <Save size={18} aria-hidden />
          Save profile
        </SubmitButton>
      </div>
    </form>
  );
}
