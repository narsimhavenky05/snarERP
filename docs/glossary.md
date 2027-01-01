# ERP glossary

Shared terms for snarERP contributors. All examples are fictional. snarERP is pre-alpha: only a stock balance calculation (`stockBalance` in `src/core.mjs`, which sums a caller-provided list of movements) exists in code; there is no persistence or ledger storage yet, and the other terms describe the intended domain.

## Items and units

- **SKU** (stock keeping unit): the identifier of one sellable or storable item variant. Example: `MUG-BLUE-350` is a blue 350 ml mug. A red mug is a different SKU.
- **UOM** (unit of measure): the unit a quantity is counted in, such as `each`, `box` or `kg`. Example: `MUG-BLUE-350` is stocked in `each`; a shipping carton of 12 is a separate UOM and needs a conversion rule.

## Places

- **Warehouse**: a site that holds stock. Example: `WH-NORTH`.
- **Bin**: a specific storage location inside a warehouse. Example: `WH-NORTH / A-03-2`.

## Tracking

- **Lot** (batch): a group of units made or received together and tracked as one. Example: lot `L-2027-01` of 200 mugs.
- **Serial**: a unique identifier for exactly one unit. Example: a kettle with serial `KT-000481`. A serial item always has a quantity of 1.

## Documents

A document records an intention or an event. A document changing status does not always change physical stock.

- **PR** (purchase requisition): an internal request to buy something. Example: the warehouse asks for 100 mugs. Approving a PR moves no stock.
- **PO** (purchase order): an order sent to a supplier. Example: PO-17 orders 100 `MUG-BLUE-350` from `Acme Ceramics`. A PO in status `sent` means stock is expected, not present.
- **Goods receipt**: the record that ordered goods physically arrived. Example: 80 of the 100 mugs arrive, so the receipt adds 80 to stock and PO-17 stays partly open.
- **Return**: goods sent back to a supplier, or received back from a customer. A supplier return reduces stock. A customer return increases stock only if the goods are accepted back.

## Stock quantities

- **On-hand**: units physically in the warehouse now, counted from the ledger. Example: 80 received minus 5 shipped gives 75 on-hand.
- **Reserved**: on-hand units promised to an order but not yet shipped. Example: a sales order reserves 20 mugs. They are still on-hand.
- **Available**: what can still be promised. `available = on-hand - reserved`. Example: 75 - 20 = 55.

## Document status versus physical stock

| Event | Document status | On-hand | Reserved | Available |
| --- | --- | --- | --- | --- |
| Start | none | 0 | 0 | 0 |
| PO-17 sent for 100 mugs | `sent` | 0 | 0 | 0 |
| Goods receipt of 80 | PO `partially received` | 80 | 0 | 80 |
| Sales order for 20 | order `confirmed` | 80 | 20 | 60 |
| Shipment of 20 | order `shipped` | 60 | 0 | 60 |

In this example, only the goods receipt and the shipment change on-hand stock. Returns also change it (see Return above). The PO and the sales order change status, and the sales order also changes reserved stock.

See also [CONTRIBUTING.md](../CONTRIBUTING.md) and [ROADMAP.md](../ROADMAP.md).
