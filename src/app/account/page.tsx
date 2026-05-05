"use client";
import { useState } from "react";
import { Crown, Info, LogOut, Settings, UserCircle2 } from "lucide-react";
import TopBar from "@/components/TopBar";
import { useAuth } from "@/lib/store";

export default function AccountPage() {
  const user = useAuth((s) => s.user);
  const login = useAuth((s) => s.login);
  const loginAnonymous = useAuth((s) => s.loginAnonymous);
  const register = useAuth((s) => s.register);
  const logout = useAuth((s) => s.logout);

  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState<string | null>(null);

  // login form
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  // register form
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [rPassword, setRPassword] = useState("");
  const [showRPw, setShowRPw] = useState(false);

  if (user) {
    return (
      <div>
        <TopBar title="Tài khoản" showBack={false} />
        <div className="p-4 flex flex-col items-center gap-3 border-b border-border">
          <div className="w-20 h-20 rounded-full bg-panel flex items-center justify-center border border-border">
            <UserCircle2 size={64} className="text-muted" />
          </div>
          <div className="text-center">
            <div className="text-[17px] font-semibold">{user.name}</div>
            <div className="text-[12px] text-muted">@{user.username}</div>
          </div>
          <button className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-brandGold text-black px-3 py-1.5 text-[12px] font-semibold">
            <Crown size={14} /> Nâng cấp VIP
          </button>
        </div>

        <ul className="flex flex-col">
          <AccountRow icon={<Settings size={18} />} label="Cài đặt" />
          <AccountRow icon={<Info size={18} />} label="Về ứng dụng" />
          <li>
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 border-b border-border text-rose-400"
            >
              <LogOut size={18} />
              <span className="text-[14px]">Đăng xuất</span>
            </button>
          </li>
        </ul>
      </div>
    );
  }

  return (
    <div>
      <TopBar title="Đăng nhập - Đăng ký" showBack={false} showInfo />
      <div className="p-4">
        <h2 className="text-[22px] font-bold">Xin chào 👋</h2>
        <p className="text-[13px] text-muted">Đăng nhập hoặc tạo tài khoản mới</p>

        <div className="mt-4 grid grid-cols-2 rounded-xl bg-panel p-1 border border-border">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setError(null);
              }}
              className={
                "py-2 rounded-lg text-[13px] font-semibold " +
                (mode === m ? "bg-panel2 text-fg" : "text-muted")
              }
            >
              {m === "login" ? "Đăng nhập" : "Đăng ký"}
            </button>
          ))}
        </div>

        {mode === "login" ? (
          <form
            className="mt-4 flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const r = login(account, password);
              if (!r.ok) setError(r.error ?? "Lỗi không xác định");
            }}
          >
            <Field label="Tài khoản">
              <input
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder="Tên đăng nhập / Email / SĐT"
                className="input"
              />
            </Field>
            <Field label="Mật khẩu">
              <div className="flex items-center bg-panel border border-border rounded-lg">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  className="flex-1 bg-transparent outline-none px-3 py-3 text-[14px]"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="px-3 text-brandBlue text-[13px]"
                >
                  {showPw ? "Ẩn" : "Hiện"}
                </button>
              </div>
            </Field>
            {error && <p className="text-rose-400 text-[12px]">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-brandBlue text-white font-semibold"
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={loginAnonymous}
              className="w-full py-3 rounded-xl bg-panel2 text-fg font-semibold border border-border"
            >
              Đăng nhập ẩn danh
            </button>

            <div className="mt-2 p-3 rounded-xl bg-panel border border-border text-[12px] leading-relaxed text-muted">
              <div className="text-fg font-semibold mb-1">Đăng nhập ẩn danh</div>
              - Hệ thống tự động tạo tài khoản
              <br />- Mật khẩu mặc định 123456 (vui lòng đổi mật khẩu)
              <br />- Không thể hỗ trợ nếu bạn không cập nhật email hoặc số điện thoại
            </div>

            <div className="p-3 rounded-xl bg-panel border border-border text-[12px] leading-relaxed text-muted">
              <div className="text-fg font-semibold mb-1">Gợi ý thử nhanh</div>
              - Đăng ký tài khoản mới rồi đăng nhập lại.
              <br />- Trường &quot;Tài khoản&quot; cho phép nhập tên đăng nhập, email hoặc
              số điện thoại.
            </div>

            <p className="text-[11px] text-muted text-center mt-2">
              Bằng cách đăng ký, bạn đồng ý với{" "}
              <span className="text-brandBlue underline">Điều khoản sử dụng (EULA)</span>{" "}
              • <span className="text-brandBlue underline">Chính sách bảo mật</span>
            </p>
          </form>
        ) : (
          <form
            className="mt-4 flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const r = register({ name, username, email, password: rPassword });
              if (!r.ok) setError(r.error);
            }}
          >
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-panel border border-border flex items-center justify-center">
                <UserCircle2 size={48} className="text-muted" />
              </div>
              <button
                type="button"
                className="mt-2 rounded-full bg-emerald-500 text-black text-[11px] font-semibold px-3 py-1"
              >
                Chọn ảnh
              </button>
            </div>

            <Field label="Biệt danh">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="vd: Lâm Phàm"
                className="input"
              />
            </Field>
            <Field label="Tên đăng nhập">
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="vd: lam_pham"
                className="input"
              />
            </Field>
            <Field label="Email">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vd: lam_pham@example.com"
                className="input"
              />
            </Field>
            <Field label="Số điện thoại">
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="vd: 0987654321"
                className="input"
              />
            </Field>
            <Field label="Mật khẩu">
              <div className="flex items-center bg-panel border border-border rounded-lg">
                <input
                  type={showRPw ? "text" : "password"}
                  value={rPassword}
                  onChange={(e) => setRPassword(e.target.value)}
                  placeholder="Tối thiểu 6 ký tự"
                  className="flex-1 bg-transparent outline-none px-3 py-3 text-[14px]"
                />
                <button
                  type="button"
                  onClick={() => setShowRPw((v) => !v)}
                  className="px-3 text-brandBlue text-[13px]"
                >
                  {showRPw ? "Ẩn" : "Hiện"}
                </button>
              </div>
            </Field>
            {error && <p className="text-rose-400 text-[12px]">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-brandBlue text-white font-semibold"
            >
              Đăng ký
            </button>
          </form>
        )}
      </div>
      <style jsx>{`
        .input {
          width: 100%;
          background: var(--panel);
          border: 1px solid var(--border);
          border-radius: 0.5rem;
          padding: 0.75rem 0.75rem;
          font-size: 14px;
          color: var(--fg);
          outline: none;
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[12px] text-fg font-medium">{label}</span>
      {children}
    </label>
  );
}

function AccountRow({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <li>
      <button className="w-full flex items-center gap-3 px-4 py-3 border-b border-border text-fg/90">
        {icon}
        <span className="text-[14px]">{label}</span>
      </button>
    </li>
  );
}
