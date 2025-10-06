import React from "react";
import { Button } from "../../button";
import { Search } from "lucide-react";
import { Input } from "../../input";

type Props = {};

const SearchBar = (props: Props) => {
  return (
    <div className="w-full max-w-md relative flex items-center border rounded-full bg-primary-90">
      <Button
        type="submit"
        size="sm"
        variant="ghost"
        className="absolute left-0 h-full rounded-l-none bg-transparent hover:bg-transparent"
      >
        <Search className="h-4 w-4" />
        <span className="sr-only">Search</span>
      </Button>
      <Input
        type="text"
        placeholder="Search by Title"
        className="flex-grow bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 ml-6"
      />
    </div>
  );
};

export default SearchBar;
