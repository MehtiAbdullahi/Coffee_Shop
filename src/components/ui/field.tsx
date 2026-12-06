"use client";

import { ark } from "@ark-ui/react/factory";
import {
  Field as ArkField,
  useFieldContext as useArkFieldContext,
} from "@ark-ui/react/field";
import { Fieldset as ArkFieldset } from "@ark-ui/react/fieldset";
import type React from "react";
import { createContext, useContext, useId } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

export const useField = useArkFieldContext;

const fieldVariants = tv({
  base: ["data-[invalid=true]:text-destructive gap-2", "group/field", "flex w-full"],
  defaultVariants: {
    orientation: "vertical",
    reverse: false,
  },
  variants: {
    /**
     * Stacks the label over the control (`vertical`), puts them side by side
     * (`horizontal`), or side by side on wide containers only (`responsive`).
     */
    orientation: {
      horizontal: [
        "cn-field-orientation-horizontal",
        "flex-row items-center",
        "has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto",
        // FieldTitle stretches like a label, so the control ends the row.
        "*:data-[slot=field-title]:flex-auto",
        "has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
      ],
      responsive: [
        "cn-field-orientation-responsive",
        "flex-col *:w-full [&>.sr-only]:w-auto",
        "@md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto",
        "@md/field-group:has-[>[data-slot=field-content]]:items-start",
        "@md/field-group:*:data-[slot=field-label]:flex-auto",
        "@md/field-group:*:data-[slot=field-title]:flex-auto",
        "@md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
      ],
      vertical: [
        "cn-field-orientation-vertical",
        "flex-col *:w-full [&>.sr-only]:w-auto",
      ],
    },
    /** Puts the control before its label, when the field is `horizontal`. */
    reverse: {
      true: [
        "data-[orientation=horizontal]:flex-row-reverse",
        "data-[orientation=vertical]:flex-col-reverse",
        "data-[orientation=responsive]:flex-col-reverse",
        "data-[orientation=responsive]:@md/field-group:flex-row-reverse",
      ],
    },
  },
});

interface FieldProps
  extends React.ComponentProps<typeof ArkField.Root>,
    VariantProps<typeof fieldVariants> {}

/**
 * The field's helper-text id, for its `FieldDescription`: Ark names the
 * element with that id in the control's `aria-describedby`.
 */
const FieldDescriptionIdContext = createContext<string | undefined>(undefined);

/**
 * Whether a part sits inside a `FieldLabel`, as a choice card's `Field` does:
 * there the field is only layout, and a `group` role would keep the card's
 * text out of its control's name.
 */
const InsideLabelContext = createContext(false);

/**
 * A boolean prop as Ark reads it: on unless absent or `false`, so a bare
 * attribute, which Vue passes as `""`, counts.
 */
const isSet = (value: unknown) =>
  value !== undefined && value !== null && value !== false;

export const Field = (props: FieldProps) => {
  const {
    orientation = "vertical",
    reverse = false,
    className,
    ids,
    ...rest
  } = props;
  const fallbackId = useId();
  const helperTextId = ids?.helperText ?? `field::${fallbackId}::helper-text`;
  const insideLabel = useContext(InsideLabelContext);

  return (
    <FieldDescriptionIdContext.Provider value={helperTextId}>
      <ArkField.Root
        className={cn(fieldVariants({ orientation, reverse }), className)}
        // Ark writes both as empty attributes; the styles match `"true"`, as
        // the other bases write them.
        data-disabled={isSet(rest.disabled) ? "true" : undefined}
        data-invalid={isSet(rest.invalid) ? "true" : undefined}
        data-orientation={orientation}
        data-slot="field"
        ids={{ ...ids, helperText: helperTextId }}
        // Ark gives the root `role="group"`; an unset role wouldn't replace it.
        role={insideLabel ? "presentation" : undefined}
        {...rest}
      />
    </FieldDescriptionIdContext.Provider>
  );
};

export const FieldSet = (
  props: React.ComponentProps<typeof ArkFieldset.Root>
) => {
  const { className, ...rest } = props;

  return (
    <ArkFieldset.Root
      className={cn("gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3 flex flex-col", className)}
      data-slot="field-set"
      {...rest}
    />
  );
};

interface FieldLegendProps
  extends React.ComponentProps<typeof ArkFieldset.Legend> {
  /**
   * The variant of the legend.
   */
  variant?: "legend" | "label";
}

export const FieldLegend = (props: FieldLegendProps) => {
  const { variant = "legend", className, ...rest } = props;

  return (
    <ArkFieldset.Legend
      className={cn("mb-1.5 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base", className)}
      data-slot="field-legend"
      data-variant={variant}
      {...rest}
    />
  );
};

export const FieldGroup = (props: React.ComponentProps<typeof ark.div>) => {
  const { className, ...rest } = props;

  return (
    <ark.div
      className={cn(
        "gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4 group/field-group @container/field-group flex w-full flex-col",
        className
      )}
      data-slot="field-group"
      {...rest}
    />
  );
};

export const FieldContent = (props: React.ComponentProps<typeof ark.div>) => {
  const { className, ...rest } = props;

  return (
    <ark.div
      className={cn(
        "gap-0.5 group/field-content flex flex-1 flex-col leading-snug",
        className
      )}
      data-slot="field-content"
      {...rest}
    />
  );
};

export const FieldLabel = (
  props: React.ComponentProps<typeof ArkField.Label>
) => {
  const { className, ...rest } = props;

  return (
    <InsideLabelContext.Provider value={true}>
      <ArkField.Label
        className={cn(
          "has-data-checked:bg-primary/5 has-data-checked:border-primary/30 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10 gap-2 group-data-[disabled=true]/field:opacity-50 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 *:data-[slot=field]:p-2.5 group/field-label peer/field-label flex w-fit font-medium text-sm",
          "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
          className
        )}
        data-slot="field-label"
        {...rest}
      />
    </InsideLabelContext.Provider>
  );
};

export const FieldRequiredIndicator = (
  props: React.ComponentProps<typeof ark.span>
) => {
  const { className, children, ...rest } = props;

  return (
    <ArkField.RequiredIndicator
      aria-hidden
      className={cn(
        "select-none text-destructive text-sm",
        "dark:text-destructive-foreground",
        className
      )}
      data-slot="field-required-indicator"
      {...rest}
    >
      {children ?? "*"}
    </ArkField.RequiredIndicator>
  );
};

export const FieldTitle = (props: React.ComponentProps<typeof ark.div>) => {
  const { className, ...rest } = props;

  return (
    <ark.div
      className={cn("gap-2 leading-snug text-sm font-medium group-data-[disabled=true]/field:opacity-50 flex w-fit items-center", className)}
      data-slot="field-title"
      {...rest}
    />
  );
};

export const FieldDescription = (props: React.ComponentProps<typeof ark.p>) => {
  const { className, ...rest } = props;
  const id = useContext(FieldDescriptionIdContext);

  return (
    <ark.p
      className={cn(
        "text-muted-foreground text-start text-sm [[data-variant=legend]+&]:-mt-1.5 font-normal leading-normal group-has-data-horizontal/field:text-balance",
        "nth-last-2:-mt-1 last:mt-0",
        "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
        className
      )}
      data-slot="field-description"
      id={id}
      {...rest}
    />
  );
};

export const FieldSeparator = (props: React.ComponentProps<typeof ark.div>) => {
  const { className, children, ...rest } = props;

  return (
    <ark.div
      className={cn("-my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2 relative", className)}
      data-content={!!children}
      data-slot="field-separator"
      {...rest}
    >
      <Separator className="absolute inset-0 top-1/2" />

      {!!children && (
        <span
          className="text-muted-foreground px-2 relative mx-auto block w-fit bg-background"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </ark.div>
  );
};

export const FieldHelper = (
  props: React.ComponentProps<typeof ArkField.HelperText>
) => {
  const { className, ...rest } = props;

  return (
    <ArkField.HelperText
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="field-helper"
      {...rest}
    />
  );
};

export const FieldError = (
  props: React.ComponentProps<typeof ArkField.ErrorText>
) => {
  const { className, ...rest } = props;

  return (
    <ArkField.ErrorText
      className={cn("text-destructive text-sm font-normal", className)}
      data-slot="field-error"
      {...rest}
    />
  );
};