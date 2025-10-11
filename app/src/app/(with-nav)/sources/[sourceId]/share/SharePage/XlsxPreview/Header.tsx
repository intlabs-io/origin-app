function numberToXlsxColumn(number: number) {
  let result = '';
  while (number > 0) {
    const remainder = (number - 1) % 26;
    result = String.fromCharCode(65 + remainder) + result;
    number = Math.floor((number - 1) / 26);
  }
  return result;
}

export const Header = ({ cols }: { cols: number }) => {
  const elements: string[] = [''];
  for (let num = 1; num <= cols; num++) {
    elements.push(numberToXlsxColumn(num));
  }

  return (
    <tr className="w-auto top-0 sticky bg-neutral-100">
      {elements.map((el: string, index: number) => (
        <th
          key={index}
          className="text-center px-4 py-2 relative border-l border-r"
        >
          {/*
           * Ethan: borders are pretty broken with border-collapse on tables.
           * They have a tendency to double-stack causing random thick borders in between cells.
           * This is a bit of a hack that fixes the issue.
           */}
          <div className="absolute top-0 right-0 left-0 bottom-0 border-t border-b" />
          {el}
        </th>
      ))}
    </tr>
  );
};
