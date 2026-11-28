function FilterGroup({ title }) {
  return (
    <div>
      <h3 className="font-semibold mb-4">{title}</h3>

      <ul className="space-y-2 text-sm text-gray-600">
        <li>
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Opção 1
          </label>
        </li>
        <li>
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Opção 2
          </label>
        </li>
      </ul>
    </div>
  );
}

export default FilterGroup;
