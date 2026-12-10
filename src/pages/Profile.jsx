import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import Avatar from "../components/Avatar.jsx";

const EMAIL_RULE = /^[^\s@]+@msunaawan\.edu\.ph$/i;

function ProfileField({
  label,
  name,
  value,
  placeholder,
  error,
  readOnly,
  onChange,
}) {
  return (
    <div className="field">
      <label htmlFor={name}>
        {label} <span>*</span>
      </label>
      <input
        id={name}
        name={name}
        value={value}
        placeholder={placeholder}
        readOnly={readOnly}
        className={error ? "error" : ""}
        onChange={onChange}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export default function Profile() {
  const { user, setUser } = useOutletContext();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleEdit() {
    setForm(user);
    setErrors({});
    setSaved(false);
    setEditing(true);
  }

  function validate() {
    const found = {};
    if (!EMAIL_RULE.test(form.email.trim())) {
      found.email = "Use your university email (@msunaawan.edu.ph).";
    }
    if (!form.position.trim()) {
      found.position = "Position is required.";
    }
    if (!form.unit.trim()) {
      found.unit = "Unit or Office is required.";
    }
    return found;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!editing) return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setUser({
      ...user,
      email: form.email.trim(),
      position: form.position.trim(),
      unit: form.unit.trim(),
    });
    setEditing(false);
    setSaved(true);
  }

  return (
    <div className="profile-wrap">
      <form className="profile-card" onSubmit={handleSubmit} noValidate>
        <div className="profile-top">
          <button
            type="button"
            className="btn-outline btn-small"
            onClick={handleEdit}
            disabled={editing}
          >
            Edit
          </button>
        </div>

        <div className="profile-head">
          <Avatar name={user.name} size="lg" />
          <h2 className="profile-name">{user.name}</h2>
        </div>

        {saved && <p className="saved-text">Profile saved.</p>}

        <ProfileField
          label="Email"
          name="email"
          value={editing ? form.email : user.email}
          placeholder="Email"
          error={errors.email}
          readOnly={!editing}
          onChange={handleChange}
        />
        <ProfileField
          label="Position"
          name="position"
          value={editing ? form.position : user.position}
          placeholder="Position"
          error={errors.position}
          readOnly={!editing}
          onChange={handleChange}
        />
        <ProfileField
          label="Unit or Office"
          name="unit"
          value={editing ? form.unit : user.unit}
          placeholder="Unit or Office"
          error={errors.unit}
          readOnly={!editing}
          onChange={handleChange}
        />

        <button type="submit" className="btn-gold btn-wide" disabled={!editing}>
          Enter
        </button>
      </form>
    </div>
  );
}
