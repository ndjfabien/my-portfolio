export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-5 bg-gray-900">
      <h1 className="text-2xl font-bold text-yellow-400">
        Fabien.dev
      </h1>

      <ul className="flex gap-6">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}