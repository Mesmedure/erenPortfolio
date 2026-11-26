import { useState } from "react";

const computers = [
  { model: "ThinkPad T14", brand: "Lenovo", type: "Laptop", ram: "16 GB", disk: "512 GB", year: 2022 },
  { model: "OptiPlex 7010", brand: "Dell", type: "Desktop", ram: "32 GB", disk: "1 TB", year: 2023 },
  { model: "Mac mini", brand: "Apple", type: "Desktop", ram: "16 GB", disk: "256 GB", year: 2024 },
];

export default function InventoryPreview() {
  const [selected, setSelected] = useState(computers[0]);

  return (
    <div className="inventory-demo">
      <header>
        <h3>Inspect a computer</h3>
        <span>Sample data</span>
      </header>
      <p>Select a computer to inspect its specifications.</p>
      <div className="inventory-columns">
        <ul aria-label="Sample computers">
          {computers.map(computer => (
            <li key={computer.model}>
              <button type="button" aria-pressed={selected === computer}
                onClick={() => setSelected(computer)}>
                <strong>{computer.model}</strong>
                <span>{computer.brand}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="computer-specs" aria-live="polite" aria-atomic="true">
          <h4>{selected.model}</h4>
          <dl>
            <div><dt>Type</dt><dd>{selected.type}</dd></div>
            <div><dt>Memory</dt><dd>{selected.ram}</dd></div>
            <div><dt>Storage</dt><dd>{selected.disk}</dd></div>
            <div><dt>Year</dt><dd>{selected.year}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}
