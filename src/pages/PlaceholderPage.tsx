export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="py-32 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-[#1b3a4f] mb-4">{title}</h1>
      <p className="text-gray-600 max-w-lg mx-auto">This page is currently under construction. Please check back later.</p>
    </div>
  );
}
