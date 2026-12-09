import { Input } from '../../../shared/components/Input';
import { Select } from '../../../shared/components/Select';
import { toOptions } from '../utils/format';
import { CATEGORIES } from '../types/subscription';

const categoryOptions = [{ value: '', label: 'All categories' }, ...toOptions(CATEGORIES)];

interface Props {
  search: string;
  category: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export function SubscriptionFilters({ search, category, onSearchChange, onCategoryChange }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Input
        label="Search"
        type="search"
        placeholder="Search by name"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Select
        label="Category"
        options={categoryOptions}
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      />
    </div>
  );
}
