// components/ErrorBox.tsx
export default function ErrorBox({ message }: { message: string }) {
  return <div className="p-3 bg-red-50 text-red-700 rounded">{message}</div>;
}
