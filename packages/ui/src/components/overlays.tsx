"use client";

import { useRef, type ReactElement, type ReactNode } from "react";
import { X } from "lucide-react";
import {
  Dialog as Modal,
  DropdownMenu as Menu,
  Popover as Popup,
  Tooltip as Tip,
} from "radix-ui";
import { cn } from "../cn";
import { Button, Heading, Text } from "./primitives";

type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  trigger?: ReactElement;
};

type SheetProps = DialogProps & { side?: "start" | "end" };

const surface =
  "z-50 overflow-auto overscroll-contain border-border bg-surface text-start font-sans text-sm text-text shadow-floating wrap-anywhere";
const closeButton = (
  <Button variant="ghost" size="icon-sm" className="shrink-0" aria-label="بستن">
    <X aria-hidden size={16} />
  </Button>
);

function ModalPanel({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  footer,
  side,
}: SheetProps) {
  const previousFocus = useRef<HTMLElement | null>(null);

  return (
    <Modal.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Modal.Trigger asChild>{trigger}</Modal.Trigger>}
      <Modal.Portal>
        <Modal.Overlay className="fixed inset-0 z-50 bg-scrim" />
        <Modal.Content
          dir="rtl"
          lang="fa"
          aria-modal="true"
          {...(!description && { "aria-describedby": undefined })}
          onOpenAutoFocus={() => {
            // Radix only restores focus to a registered trigger for modals.
            const active = document.activeElement;
            previousFocus.current =
              active instanceof HTMLElement ? active : null;
          }}
          onCloseAutoFocus={(event) => {
            if (!trigger && previousFocus.current?.isConnected) {
              event.preventDefault();
              previousFocus.current.focus({ preventScroll: true });
            }
          }}
          className={cn(
            surface,
            "fixed flex flex-col gap-4 p-4 sm:p-6",
            side
              ? "inset-y-0 h-dvh w-full max-w-sm"
              : "inset-0 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg rounded-lg border",
            side === "start" && "start-0 border-e",
            side === "end" && "end-0 border-s",
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="grid min-w-0 gap-2">
              <Modal.Title asChild>
                <Heading>{title}</Heading>
              </Modal.Title>
              {description && (
                <Modal.Description asChild>
                  <Text as="p" tone="muted">
                    {description}
                  </Text>
                </Modal.Description>
              )}
            </div>
            <Modal.Close asChild>{closeButton}</Modal.Close>
          </div>
          <div className="min-w-0 flex-auto">{children}</div>
          {footer != null && (
            <div className="flex flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:flex-wrap sm:justify-end">
              {footer}
            </div>
          )}
        </Modal.Content>
      </Modal.Portal>
    </Modal.Root>
  );
}

export function Dialog(props: DialogProps) {
  return <ModalPanel {...props} />;
}

export function Sheet({ side = "end", ...props }: SheetProps) {
  return <ModalPanel {...props} side={side} />;
}

export function Popover({
  trigger,
  children,
  label,
}: {
  trigger: ReactElement;
  children: ReactNode;
  label: string;
}) {
  return (
    <Popup.Root>
      <Popup.Trigger asChild>{trigger}</Popup.Trigger>
      <Popup.Portal>
        <Popup.Content
          dir="rtl"
          lang="fa"
          aria-label={label}
          align="start"
          sideOffset={8}
          collisionPadding={16}
          className={cn(
            surface,
            "flex max-h-(--radix-popover-content-available-height) w-80 max-w-(--radix-popover-content-available-width) items-start gap-2 rounded-md border p-4",
          )}
        >
          <div className="min-w-0 flex-1">{children}</div>
          <Popup.Close asChild>{closeButton}</Popup.Close>
        </Popup.Content>
      </Popup.Portal>
    </Popup.Root>
  );
}

export function Tooltip({
  label,
  children,
}: {
  label: string;
  children: ReactElement;
}) {
  return (
    <Tip.Provider delayDuration={300}>
      <Tip.Root>
        <Tip.Trigger asChild>{children}</Tip.Trigger>
        <Tip.Portal>
          <Tip.Content
            dir="rtl"
            lang="fa"
            sideOffset={4}
            collisionPadding={16}
            className="z-50 w-fit max-w-[min(20rem,var(--radix-tooltip-content-available-width))] rounded-sm bg-brand px-3 py-2 text-start font-sans text-xs text-on-brand shadow-floating wrap-anywhere"
          >
            {label}
            <Tip.Arrow className="fill-brand" />
          </Tip.Content>
        </Tip.Portal>
      </Tip.Root>
    </Tip.Provider>
  );
}

type MenuItem = {
  label: string;
  onSelect: () => void;
  disabled?: boolean;
  danger?: boolean;
};

export function DropdownMenu({
  trigger,
  items,
}: {
  trigger: ReactElement;
  items: readonly MenuItem[];
}) {
  return (
    <Menu.Root dir="rtl">
      <Menu.Trigger asChild>{trigger}</Menu.Trigger>
      <Menu.Portal>
        <Menu.Content
          lang="fa"
          align="start"
          sideOffset={8}
          collisionPadding={16}
          className={cn(
            surface,
            "max-h-(--radix-dropdown-menu-content-available-height) w-56 max-w-(--radix-dropdown-menu-content-available-width) rounded-md border p-1",
          )}
        >
          {items.length === 0 && (
            <Menu.Item disabled className="px-3 py-2 text-secondary-text">
              گزینه‌ای وجود ندارد
            </Menu.Item>
          )}
          {items.map(({ label, onSelect, disabled, danger }, index) => (
            <Menu.Item
              key={`${label}-${index}`}
              disabled={disabled}
              onSelect={() => onSelect()}
              className={cn(
                "cursor-pointer rounded-sm px-3 py-2 select-none focus-visible:-outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-60",
                danger
                  ? "text-danger data-highlighted:bg-danger-soft"
                  : "data-highlighted:bg-selected data-highlighted:text-brand",
              )}
            >
              {label}
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
