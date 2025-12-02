type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <input
      type="text"
      placeholder="Search bookmarks..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 mb-4"
    />
  );
};

export default SearchBar;
