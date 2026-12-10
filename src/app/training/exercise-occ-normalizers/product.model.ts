// Add new field to the Spartacus Product type.
// (sapUnit is already part of Product; Spartacus just doesn't request it by default.)
declare module '@spartacus/core' {
  interface Product {
    isLowStock?: boolean;
  }
}
export {};
