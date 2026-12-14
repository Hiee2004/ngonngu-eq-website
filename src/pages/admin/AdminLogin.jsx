import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../api/client";
import { btnPrimary, inputCls, labelCls } from "../../utils/adminStyles";

export default function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/api/auth/login", form);
      navigate(location.state?.from || "/admin/config", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ice px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-xl bg-white p-8 shadow-lg">
        <h1 className="text-center text-2xl font-bold text-navy">Đăng nhập quản trị</h1>
        <p className="mt-1 text-center text-sm text-gray-500">Ngôn ngữ và EQ - Trang quản trị</p>

        <div className="mt-6 space-y-4">
          <div>
            <label className={labelCls}>Tên đăng nhập</label>
            <input
              autoFocus
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className={inputCls}
              autoComplete="username"
            />
          </div>
          <div>
            <label className={labelCls}>Mật khẩu</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className={inputCls}
              autoComplete="current-password"
            />
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <button disabled={loading} className={`${btnPrimary} mt-6 w-full py-2.5`}>
          {loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>
    </div>
  );
}
