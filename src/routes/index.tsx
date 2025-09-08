import { Title } from "@solidjs/meta";
import { Search } from '@kobalte/core/search';
import { createAsync, query } from '@solidjs/router';
import { createSignal, Show, Suspense } from 'solid-js';

type Option = {
  id: number;
  name: string
}

const getOptions = query(async (query?: string) => {
  "use server"
  if (!query) return [];
  await new Promise(resolve => setTimeout(resolve, 2000));
  return [
    { id: 1, name:  `${query} 1` },
    { id: 2, name:  `${query} 2` },
  ]
}, "getOptions")

export default function Home() {
  const [result, setResult] = createSignal<Option>()
  const [searchQuery, setSearchQuery] = createSignal<string>()
  const options = createAsync(() => getOptions(searchQuery()))
  return (
    <main class="flex justify-center flex-col items-center">
      <Title>Hello World</Title>
      <h1>Hello world!</h1>
        <Show when={result()}>
          Selected: {JSON.stringify(result())}
        </Show>
      <form onsubmit={e => console.log('submit', new FormData(e.target))}>
        <Suspense fallback={"Loading"}>
        <Search
          triggerMode="focus"
          options={options() ?? []}
          onInputChange={query => setSearchQuery(query)}
          onChange={result => setResult(result ?? undefined)}
          debounceOptionsMillisecond={300}
          optionValue="id"
          optionLabel="name"
          placeholder="Search an option..."
          itemComponent={(props) => (
            <Search.Item item={props.item}>
              <Search.ItemLabel>{props.item.rawValue.name}</Search.ItemLabel>
            </Search.Item>
          )}
        >
          <Search.Control class="border w-full">
            <Search.Indicator>
              <Search.Icon>🔎</Search.Icon>
            </Search.Indicator>
            <Search.Input />
          </Search.Control>
          <Search.Portal>
            <Search.Content class="bg-white shadow-sm p-2" onCloseAutoFocus={(e) => e.preventDefault()}>
              <Search.Listbox />
              <Search.NoResult>
                😬 Nothing found
              </Search.NoResult>
            </Search.Content>
          </Search.Portal>
        </Search>
        </Suspense>

      </form>
    </main>
  );
}
