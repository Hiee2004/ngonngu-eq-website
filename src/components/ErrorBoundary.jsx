import { Component } from "react";

// Một trang bị lỗi khi hiển thị -> hiện thông báo + nút tải lại, thay vì cả trang trắng trơn.
// resetKey đổi (VD chuyển trang) thì thử hiển thị lại
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidUpdate(prev) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null });
  }

  componentDidCatch(error, info) {
    console.error("Lỗi hiển thị trang:", error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-4xl">⚠</p>
        <h1 className="mt-2 text-xl font-bold text-navy">Trang gặp lỗi khi hiển thị</h1>
        <p className="mt-2 text-sm text-gray-500">Hãy tải lại trang. Nếu vẫn lỗi, gửi dòng dưới đây cho người phát triển.</p>
        <code className="mt-4 block rounded bg-gray-100 p-3 text-left text-xs text-red-600">{String(this.state.error.message || this.state.error)}</code>
        <button onClick={() => location.reload()} className="mt-5 rounded-md bg-navy px-5 py-2 text-sm font-semibold text-white">
          Tải lại trang
        </button>
      </div>
    );
  }
}
