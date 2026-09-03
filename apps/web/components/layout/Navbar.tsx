import { Button } from "../ui/button";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-99 border-primary/10 border-b-2 bg-white/60 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <nav className="flex h-20 items-center justify-between py-4">
          <div className="font-bold text-lg">Pawsitive</div>
          <ul className="flex space-x-4">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
          <Button className="rounded-full">Shop Now</Button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
