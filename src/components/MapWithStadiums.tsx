"use client";

import * as React from "react";
import {
  Command,
  CommandInput,
  CommandItem,
  CommandList,
  CommandGroup,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { StadiumsType } from "@/constants/fakeData";

interface AddressSelectSearchProps {
  data: StadiumsType[];
  onSelect: (id: number) => void;
}

export const AddressSelectSearch: React.FC<AddressSelectSearchProps> = ({
  data,
  onSelect,
}) => {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [selected, setSelected] = React.useState<StadiumsType | null>(null);
  const [modalOpen, setModalOpen] = React.useState(false);

  const filtered = React.useMemo(() => {
    if (!search.trim()) return data;
    return data.filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.address.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, data]);

  const handleSelect = (stadium: StadiumsType) => {
    setSelected(stadium);
    onSelect(stadium.id);
    setSearch(stadium.name); // gán value cho input
    setOpen(false);
  };

  return (
    <div className="w-full max-w-md">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Command>
            <CommandInput
              placeholder="Tìm sân theo tên hoặc địa chỉ..."
              value={search}
              onValueChange={(val: any) => {
                setSearch(val);
                setOpen(true); // khi focus/gõ → luôn mở
              }}
              onFocus={() => setOpen(true)}
            />
          </Command>
        </PopoverTrigger>

        <PopoverContent className="w-full p-0">
          <Command shouldFilter={false}>
            <CommandList>
              <CommandGroup>
                {filtered.map((stadium) => (
                  <CommandItem
                    key={stadium.id}
                    value={stadium.name}
                    onSelect={() => handleSelect(stadium)}
                    className="flex flex-col items-start cursor-pointer"
                  >
                    <span className="text-sm font-medium">{stadium.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {stadium.address}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup>
                <CommandItem
                  onSelect={() => {
                    setModalOpen(true);
                    setOpen(false);
                  }}
                  className="text-sm text-blue-600 cursor-pointer hover:underline"
                >
                  Không tìm thấy sân?
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {/* Modal thêm sân */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Thêm sân mới</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p>Nhập thông tin để thêm sân mới.</p>
            {/* TODO: Form thêm sân */}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
