import { useState } from "react";
import api from "../../api/client";
import PageHeader from "../../components/admin/PageHeader";
import Notice from "../../components/admin/Notice";
import { btnPrimary, cardCls, inputCls, labelCls } from "../../utils/adminStyles";

const empty = { currentPassword: "", newPassword: "", confirm: "" };

export default function AdminAccount() {
  const [form, setForm] = useState(empty);
  const [notice, setNotice] = useState(null);

  const save = async (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirm) {
      setNotice({ type: "error", text: "Nhập lại mật khẩu mới không khớp" });
      return;
    }
    try {
      await api.put("/api/auth/password", { currentPassword: form.currentPassword, newPassword: form.newPassword });
      setForm(empty);
      setNotice({ type: "ok", text: "Đã đổi mật khẩu" });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  };

  const field = (name, label, autoComplete) => (
    <div>
      <label className={labelCls}>{label}</label>
      <input type="password" value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} className={inputCls} autoComplete={autoComplete} />
    </div>
  );

  return (
    <div>
      <PageHeader title="Đổi mật khẩu" />
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <form onSubmit={save} className={`${cardCls} max-w-md space-y-4`}>
        {field("currentPassword", "Mật khẩu hiện tại", "current-password")}
        {field("newPassword", "Mật khẩu mới (tối thiểu 8 ký tự)", "new-password")}
        {field("confirm", "Nhập lại mật khẩu mới", "new-password")}
        <button className={btnPrimary}>Đổi mật khẩu</button>
      </form>
    </div>
  );
}
