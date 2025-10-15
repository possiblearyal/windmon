import { typeChart } from "@/settings/types";
import React from "react";

export default function TypeChartTable() {
  const types = Object.keys(typeChart);

  const getEffectiveness = (attack: string, defend: string) => {
    const defender = typeChart[defend];
    if (defender.immunities.includes(attack))
      return { label: "0", cls: "bg-gray-700 text-white" };
    if (defender.weaknesses.includes(attack))
      return { label: "2", cls: "bg-green-500 text-white" };
    if (defender.resistances.includes(attack))
      return { label: "1/2", cls: "bg-red-600 text-white" };
    return { label: "1", cls: "bg-white text-black" };
  };

  return (
    <div className="overflow-auto h-[99vh] flex flex-row items-center justify-center">
      <table className="border-collapse border border-border w-full h-full">
        <thead>
          <tr className="bg-black text-white">
            <th className="sticky left-0 z-10 p-2 text-sm font-semibold">
              ATTACK / DEFENSE
            </th>
            {types.map((defenseType) => (
              <th
                key={defenseType}
                className="px-3 py-1 text-xs font-semibold border border-border"
                style={{ backgroundColor: `#${typeChart[defenseType].color}` }}
              >
                {defenseType.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {types.map((attackType) => (
            <tr key={attackType}>
              <th
                className="sticky left-0 bg-white text-black border border-border text-xs font-semibold"
                style={{ color: `#${typeChart[attackType].color}` }}
              >
                {attackType.toUpperCase()}
              </th>

              {types.map((defenseType) => {
                const effectiveness = getEffectiveness(attackType, defenseType);
                return (
                  <td
                    key={`${attackType}-${defenseType}`}
                    className={`text-center border border-border text-xs font-bold w-6 h-6 ${effectiveness.cls}`}
                  >
                    {effectiveness.label}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
