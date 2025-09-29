import { UnstructuredConfig } from './types';

export default function Config({
  unstructuredConfig,
  setUnstructuredConfig,
}: {
  unstructuredConfig: UnstructuredConfig;
  setUnstructuredConfig: (config: UnstructuredConfig) => void;
}) {
  const { autoEntity, autoParagraph, autoExclude } = unstructuredConfig;
  return (
    <div>
      <div>
        <div className="flex-col space-y-6">
          <div>
            <p>
              Which <strong>action</strong> would you like to happen with the
              rules:
            </p>
            <ButtonToggle
              items={['redact', 'exclude']}
              value={autoExclude ? 'exclude' : 'redact'}
              onChange={(value: string) =>
                setUnstructuredConfig({
                  ...unstructuredConfig,
                  autoExclude: value === 'exclude',
                })
              }
            />
          </div>
          <div>
            <p>
              The Action should be applied on a word or on the whole paragraph:
            </p>
            <ButtonToggle
              items={['word', 'paragraph']}
              value={autoParagraph ? 'paragraph' : 'word'}
              onChange={(value: string) =>
                setUnstructuredConfig({
                  ...unstructuredConfig,
                  autoParagraph: value === 'paragraph',
                })
              }
            />
          </div>
          <div>
            <p>
              The Word or Paragraph should match a condition based on an entity
              (e.g: Person, Email) or text value (e.g. John Doe,
              john@email.com):
            </p>
            <ButtonToggle
              items={['text', 'entity']}
              value={autoEntity ? 'entity' : 'text'}
              onChange={(value: string) =>
                setUnstructuredConfig({
                  ...unstructuredConfig,
                  autoEntity: value === 'entity',
                })
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ButtonToggle({
  items,
  value,
  onChange,
}: {
  items: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="inline-flex">
      {items.map((item: string, index: number) => (
        <button
          key={item}
          className={`text-sm m-0 border-primary border py-1 px-2 ${
            item === value
              ? 'bg-primary text-neutral-100'
              : 'bg-neutral-100 text-neutral-900'
          } 
          ${index === 0 ? 'rounded-l' : ''}
          ${index === items.length - 1 ? 'rounded-r' : ''}
          `}
          onClick={() => onChange(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
