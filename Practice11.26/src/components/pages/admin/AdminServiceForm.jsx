import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCategories } from "../../../hooks/useCategories";
import { createService } from "../../../api/servicesApi";
import { useServices } from "../../../hooks/useServices";
import ImagePicker from "../../Admin/ImagePicker.jsx";
import ErrorMessage from "../../common/ErrorMessage.jsx";
import { updateServices } from "../../../api/servicesApi.js";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  duration: "",
  description: "",
  image: "",
  available: true,
};

const base =
  "w-full rounded-xl border bg-surface-2 px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-primary/30";

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error && (
        <span className="mt-1 block text-xs text-red-500">{error}</span>
      )}
    </label>
  );
}

function validate(f, takenNames) {
  const e = {};
  const name = f.name.trim();
  if (!name) e.name = "Введите название";
  else if (name.length < 3) e.name = "Минимум 3 символа";
  else if (name.length > 60) e.name = "Не длиннее 60 символов";
  else if (takenNames.includes(name.toLowerCase()))
    e.name = "Такая услуга уже есть";

  if (!f.category) e.category = "Выберите категорию";

  const price = Number(f.price);
  if (!(price > 0)) e.price = "Цена должна быть больше 0";
  else if (price > 1000000) e.price = "Слишком большая цена";

  const d = Number(f.duration);
  if (!Number.isInteger(d) || d <= 0) e.duration = "Целое число минут больше 0";
  else if (d > 1440) e.duration = "Не больше 1440 мин (сутки)";

  const img = f.image.trim();
  if (img && !/^(https?:\/\/|\/|data:image\/)/.test(img))
    e.image = "Ссылка должна начинаться с http:// или https://";

  return e;
}

const toForm = (s) => ({
  name: s.name,
  category: s.category,
  price: String(s.price),
  duration: String(s.duration),
  description: s.description ?? "",
  image: s.image ?? "",
  available: s.available,
});

function ServiceForm({ service, services, reload }) {
  const { categories } = useCategories();
  const isEdit = Boolean(service);
  const [form, setForm] = useState(service ? toForm(service) : emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const fieldClass = (name) =>
    `${base} ${errors[name] ? "border-red-500" : "border-line focus:border-primary"}`;

  const takenNames = services
    .filter((s) => s.id !== service?.id)
    .map((s) => s.name.toLowerCase());

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(form, takenNames);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.currentTarget.elements[first]?.focus();
      return;
    }

    const data = {
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      duration: Number(form.duration),
      description: form.description.trim(),
      image: form.image.trim(),
      available: form.available,
    };

    setSaving(true);
    setMessage(null);
    try {
      if (isEdit) {
        await updateServices(service.id, data);
        setMessage({ ok: true, text: "Изменения сохранены" });
      } else {
        await createService(data);
        setForm(emptyForm);
        setMessage({ ok: true, text: "Услуга добавлена" });
      }
      reload();
    } catch (err) {
      setMessage({ ok: false, text: err.message });
    } finally {
      setSaving(false);
    }
  }

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    const next = { ...form, [name]: type === "checkbox" ? checked : value };
    setForm(next);
    if (errors[name])
      setErrors({ ...errors, [name]: validate(next, takenNames)[name] });
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    if (!name) return;
    setErrors({ ...errors, [name]: validate(form, takenNames)[name] });
  };

  return (
    <div>
      <Link to="/admin/services" className="text-sm text-muted hover:text-ink">
        ← К услугам
      </Link>
      <h1 className="mt-2 text-3xl font-semibold">
        {isEdit ? "Редактирование услуги" : "Новая услуга"}
      </h1>

      <form
        onSubmit={handleSubmit}
        onBlur={handleBlur}
        noValidate
        className="mt-6 grid max-w-4xl gap-6 rounded-2xl border border-line bg-surface p-5 lg:grid-cols-[1fr_300px]"
      >
        <div className="space-y-4">
          <Field label="Наименование" error={errors.name}>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className={fieldClass("name")}
              placeholder="Например, Чип-тюнинг Stage 2"
            />
          </Field>

          <Field label="Категория" error={errors.category}>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className={fieldClass("category")}
            >
              <option value="">Выберите категорию</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Стоимость, $" error={errors.price}>
              <input
                name="price"
                type="number"
                min="0"
                value={form.price}
                onChange={handleChange}
                className={fieldClass("price")}
                placeholder="100"
              />
            </Field>
            <Field label="Длительность, мин" error={errors.duration}>
              <input
                name="duration"
                type="number"
                min="0"
                value={form.duration}
                onChange={handleChange}
                className={fieldClass("duration")}
                placeholder="60"
              />
            </Field>
          </div>

          <Field label="Описание">
            <textarea
              name="description"
              rows="3"
              maxLength="300"
              resize-y
              value={form.description}
              onChange={handleChange}
              className={fieldClass("description")}
              placeholder="Коротко о том, что входит в услугу"
            />

            <p className="mt-1 text-right text-xs text-muted">
              {form.description.length} / 300
            </p>
          </Field>

          <label className="flex cursor-pointer items-center gap-3 text-sm">
            <input
              type="checkbox"
              name="available"
              checked={form.available}
              onChange={handleChange}
              className="h-4 w-4 accent-primary"
            />
            Доступна для записи
          </label>
        </div>

        <ImagePicker
          value={form.image}
          inputClass={fieldClass("image")}
          error={errors.image}
          onChange={(image) => {
            setForm({ ...form, image });
            setErrors({ ...errors, image: undefined });
          }}
        />

        {message && (
          <p
            className={`text-sm ${message.ok ? "text-emerald-500" : "text-red-500"}`}
          >
            {message.text}
          </p>
        )}

        <div className="flex items-center gap-4 border-t border-line pt-4 lg:col-span-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary/85 transition cursor-pointer disabled:opacity-50"
          >
            {saving
              ? "Сохраняю..."
              : isEdit
                ? "Сохранить изменения"
                : "Добавить услугу"}
          </button>
          {message && (
            <p
              className={`text-sm ${message.ok ? "text-emerald-500" : "text-red-500"}`}
            >
              {message.text}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

function AdminServiceForm() {
  const { id } = useParams();
  const { services, loading, error, reload } = useServices();
  const service = id ? services.find((s) => s.id === id) : null;

  if (loading && services.length === 0)
    return <p className="text-muted">Загрузка...</p>;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (id && !service) {
    return (
      <p className="py-10 text-center text-muted">
        Услуга не найдена.{" "}
        <Link to="/admin/services" className="underline">
          К услугам
        </Link>
      </p>
    );
  }

  return (
    <ServiceForm
      key={id ?? "new"}
      service={service}
      services={services}
      reload={reload}
    />
  );
}

export default AdminServiceForm;
