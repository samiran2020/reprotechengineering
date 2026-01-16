export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-20">
      <div className="mx-auto max-w-7xl px-6 py-6 text-sm text-gray-500 flex justify-between">
        <p>© {new Date().getFullYear()} MyBrand</p>
        <p>All rights reserved</p>
      </div>
    </footer>
  );
}
