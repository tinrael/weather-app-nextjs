import { ChangeEventHandler, FormEventHandler } from "react";
import { IoSearch } from "react-icons/io5";

type Props = {
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement> | undefined;
  onSubmit: FormEventHandler<HTMLFormElement> | undefined;
};

export default function SearchBox({ value, onChange, onSubmit }: Props) {
  return (
    <form className="flex" onSubmit={onSubmit}>
      <input
        type="text"
        name="search"
        placeholder="Search"
        className="max-w-52 border border-gray-300 rounded-l-md px-2 py-2 text-2xl"
        value={value}
        onChange={onChange}
      />
      <button className="rounded-r-md px-4 text-white bg-blue-500 hover:bg-blue-600">
        <IoSearch className="text-3xl" />
      </button>
    </form>
  );
}
