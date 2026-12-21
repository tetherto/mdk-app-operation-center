import {
  type DataTableSortingState,
  ErrorCard,
  Spinner,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@tetherto/mdk-react-devkit";
import { useReducer, useState } from "react";
import { useNavigate } from "react-router";

import { containerDetailLink } from "../../app-routes";
import { Page } from "../../components/page";
import { useDebouncedValue } from "../../lib/use-debounced-value";
import { usePageFor } from "../../lib/use-page-for";
import { VIEW_STATUS } from "../../lib/view-status";
import { explorerFiltersReducer, filterOf, INITIAL_EXPLORER_FILTERS } from "./explorer-filters";
import {
  type ContainerOption,
  type ExplorerFilter,
  filterRackRows,
  pageOf,
  type RackExplorerRow,
} from "./explorer-shape";
import { sortKey, sortRackRows, toMinerSort } from "./explorer-sort";
import { ExplorerTableFooter } from "./explorer-table-footer";
import { type Tab, SEARCH_PLACEHOLDERS, TABS } from "./explorer-tabs";
import { ExplorerToolbar } from "./explorer-toolbar";
import { MinersTab } from "./miners-tab";
import { RacksTable } from "./racks-table";
import { useExplorerContainers } from "./use-explorer-containers";
import { useExplorerExport } from "./use-explorer-export";
import { useExplorerTab } from "./use-explorer-tab";

const PAGE_SIZE = 10;
/** The miners route searches on the server: wait for a pause in typing before asking. */
const SEARCH_DEBOUNCE_MS = 300;

const filterKey = ({ search, containerId }: ExplorerFilter) =>
  JSON.stringify([search, containerId ?? null]);

/** Each tab sorts on its own, as each has its own columns; neither starts sorted. */
const NO_SORTING: Record<Tab, DataTableSortingState> = {
  [TABS.RACKS]: [],
  [TABS.MINERS]: [],
};

type ExplorerTabsProps = {
  racks: RackExplorerRow[];
  containers: ContainerOption[];
  containerNames: ReadonlyMap<string, string>;
};

const ExplorerTabs = ({ racks: allRacks, containers, containerNames }: ExplorerTabsProps) => {
  const navigate = useNavigate();
  const [tab, setTab] = useExplorerTab();
  const [filters, dispatch] = useReducer(explorerFiltersReducer, INITIAL_EXPLORER_FILTERS);
  const [sorting, setSorting] = useState(NO_SORTING);
  const filter = filterOf(filters, tab);
  const racksFilter = filterOf(filters, TABS.RACKS);

  // Only the typed search waits; a picked container applies at once.
  const search = useDebouncedValue(filterOf(filters, TABS.MINERS).search, SEARCH_DEBOUNCE_MS);
  const minersFilter: ExplorerFilter = { search, containerId: filters.containerId };
  const minersSort = toMinerSort(sorting[TABS.MINERS]);

  // Each table goes back to its first page when the list it pages through
  // changes — a new filter, or a new order — so page 1 is always the top of
  // what is on screen. The miners one waits for the debounced search to be the
  // one fetched.
  const [racksPage, setRacksPage] = usePageFor(
    `${filterKey(racksFilter)}|${sortKey(sorting[TABS.RACKS])}`,
  );
  const [minersPage, setMinersPage] = usePageFor(
    `${filterKey(minersFilter)}|${sortKey(sorting[TABS.MINERS])}`,
  );

  // Sorted before paging, so a sorted column orders every rack the filter kept
  // and not the ten on screen; the export takes the same rows.
  const racks = sortRackRows(filterRackRows(allRacks, racksFilter), sorting[TABS.RACKS]);
  const rowsExport = useExplorerExport({ tab, racks, minersFilter, minersSort, containerNames });

  const handleFilterChange = (next: ExplorerFilter) => {
    dispatch({ tab, filter: next });
  };

  const handleSortingChange = (sorted: Tab) => (next: DataTableSortingState) => {
    setSorting((current) => ({ ...current, [sorted]: next }));
  };

  const openContainer = ({ containerId }: { containerId: string }) => {
    void navigate(containerDetailLink(containerId), { relative: "path" });
  };

  return (
    <Tabs variant="underline" value={tab} onValueChange={setTab}>
      <TabsList className="op-centre-lite-tabs">
        <TabsTrigger value={TABS.RACKS}>Racks</TabsTrigger>
        <TabsTrigger value={TABS.MINERS}>Miners</TabsTrigger>
      </TabsList>
      <div className="op-centre-lite-explorer">
        <ExplorerToolbar
          filter={filter}
          containers={containers}
          searchPlaceholder={SEARCH_PLACEHOLDERS[tab]}
          onFilterChange={handleFilterChange}
          onExport={rowsExport.exportRows}
        />
        {rowsExport.error === undefined ? null : (
          <ErrorCard title="Export failed" error={rowsExport.error} />
        )}
        <TabsContent value={TABS.RACKS}>
          <RacksTable
            rows={pageOf(racks, racksPage, PAGE_SIZE)}
            sorting={sorting[TABS.RACKS]}
            onSortingChange={handleSortingChange(TABS.RACKS)}
            onRowClick={openContainer}
          />
          <ExplorerTableFooter
            page={racksPage}
            pageSize={PAGE_SIZE}
            total={racks.length}
            onPageChange={setRacksPage}
          />
        </TabsContent>
        <TabsContent value={TABS.MINERS}>
          <MinersTab
            filter={minersFilter}
            containerNames={containerNames}
            page={minersPage}
            pageSize={PAGE_SIZE}
            sorting={sorting[TABS.MINERS]}
            sort={minersSort}
            onSortingChange={handleSortingChange(TABS.MINERS)}
            onPageChange={setMinersPage}
            onRowClick={openContainer}
          />
        </TabsContent>
      </div>
    </Tabs>
  );
};

/** Racks and miners of the site as tables: search, filter by container, page and export. */
export const ExplorerPage = () => {
  const view = useExplorerContainers();

  return (
    <Page title="Explorer">
      {view.status === VIEW_STATUS.LOADING ? <Spinner type="circle" /> : null}
      {view.status === VIEW_STATUS.ERROR ? (
        <ErrorCard title="Could not load the containers" error={view.message} />
      ) : null}
      {view.status === VIEW_STATUS.READY ? (
        <ExplorerTabs
          racks={view.racks}
          containers={view.containers}
          containerNames={view.containerNames}
        />
      ) : null}
    </Page>
  );
};
