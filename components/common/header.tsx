import { MenuIcon } from "lucide-react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "../ui/select";

const Header = () => {
  return (
    <header className="bg-primary p-5 items-center">
      <div className="flex gap-4 text-white items-center">
        <Select>
          <SelectTrigger className="border-none">
            <Button variant="ghost">
              <MenuIcon className="textw-white" />
            </Button>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="apple">Clientes</SelectItem>
              <SelectItem value="banana">Contas</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <h2>MBA My Bank</h2>
      </div>
    </header>
  );
};

export default Header;
