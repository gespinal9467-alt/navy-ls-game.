export const formExamples = {
  'DD 2875': ['System access request', 'When a sailor needs an assigned system role, document the requested access and approvals so an administrator can provision the appropriate account.'],
  'DD 577': ['Appointment or termination record', 'When an accountable role changes hands, document the delegation or termination so reviewers can confirm who held authority.'],
  'DD 285': ['Appointment of military postal clerk or mail orderly', 'Record who is designated to perform mail duties so the command can verify that an individual is authorized to handle mail.'],
  'DD 282': ['DoD printing requisition', 'When a job must be routed for printing, record quantity and specifications so the printing activity can identify and produce the requested work.'],
  'SF 364': ['Supply discrepancy report', 'When a shipment has a reportable shortage or wrong item, tie the discrepancy to its receipt and supporting documents so it can be investigated.'],
  'SF 368': ['Product quality deficiency report', 'When a suspected defect affects the quality of a supplied item, identify the item and describe the defect so the responsible activity can investigate.'],
  'SF 44': ['Purchase order, invoice, and voucher', 'In a training scenario where use is authorized, combine the purchase, receipt, and payment documentation in a single record.'],
  'OF 1164': ['Claim for reimbursement for expenditures on official business', 'Record authorized expenses and supporting documentation so a reviewer can determine the amount eligible for reimbursement.'],
  'SF 1034': ['Public voucher for purchases and services other than personal', 'Record the payment claim and supporting transaction details so the payment can be traced to the purchase or service.'],
  'SF 1199A': ['Direct deposit sign-up form', 'In a fictional enrollment, practice identifying the payment and banking fields so a payment can be directed to the designated account.'],
  'SF 182': ['Authorization, agreement, and certification of training', 'Route a proposed training event for approval and keep a record of the authorized training and costs.'],
  'SF 700': ['Security container information', 'Use a fictional container record to practice identifying emergency contacts and accountability information for a security container.'],
  'DD 1348': ['Requisition or issue documentation', 'A storeroom uses the requisition document number to trace a supply request through processing.'],
  'DD 1348-1A': ['Issue, release, and receipt documentation', 'At turnover, match the document number and quantity on the issue document to the cartons being transferred.'],
  'DD 1149': ['Requisition and invoice or shipping documentation', 'When a transfer calls for this form, list each line item so both activities can reconcile the shipment against the same record.'],
  'DD 1155': ['Order for supplies or services', 'A buyer documents the authorized order and terms so receiving personnel can match a delivery to the purchase.'],
  'DD 250': ['Material inspection and receiving report', 'Receiving personnel document inspection and acceptance when the contract calls for this report.'],
  'DD 200': ['Financial liability investigation of property loss', 'After a controlled item is reported missing, document the facts and circumstances for review. The report supports the investigation and its findings.'],
  'DD 1384': ['Transportation control and movement document', 'Transportation staff record the shipment identifiers and routing information so the receiving activity can trace the movement.'],
  'DD 1387-2': ['Special handling data and certification', 'For a shipment that calls for special handling documentation, use the sample to practice communicating handling information to the carrier.'],
  'SF 1103': ['Government bill of lading', 'Use this historical example to see how carrier and shipment information supported a transportation record.']
};

export const formLessons = {
  'DD 1348-1A':'Enter a fictional document number, item identifier, unit of issue, and quantity. Compare the quantity released with the quantity received before acknowledging receipt.',
  'DD 1149':'Enter a fictional ship-from and ship-to activity, then list an item, its unit of issue, and quantity. Identify who releases and who acknowledges the shipment.',
  'DD 1155':'Find the order number, delivery information, and line-item fields. Use a fictional order to compare the quantity and unit price to the extended total.',
  'DD 250':'Use a fictional order and shipment number. Identify where the form records the quantity inspected and the evidence of acceptance.',
  'DD 200':'Describe a fictional loss, identify the affected property, and record the known circumstances. Find where the investigation and approval are documented.',
  'SF 364':'Use a fictional shipment that arrived short. Record what was ordered, what arrived, and the difference, then identify the supporting paperwork.',
  'SF 368':'Describe a fictional product defect, record the affected item and lot if shown, and identify what evidence a reviewer needs.',
  'DD 1384':'Trace a fictional shipment from origin to destination. Match the movement identifier and handling information to the source paperwork.'
};

export const studyTopics = [
 ['Financial Management','Appropriations',8],
 ['Financial Management','Financial Resource Management',8],
 ['Financial Management','OPTAR Records, Logs & Files',8],
 ['Inventory Management','Inventory Procedures',5],
 ['Inventory Management','Material Expenditures',4],
 ['Inventory Management','Stock Record Management',5],
 ['Material Management','Material Handling & Shipment',6],
 ['Material Management','Material Receipt Procedures',3],
 ['Material Management','Material Stowage',3],
 ['Material Procurement','Configuration Management',1],
 ['Material Procurement','Material Identification',1],
 ['Material Procurement','Material Procurement Procedures',2],
 ['Material Procurement','Requisition File Maintenance',2],
 ['Supply Organization, Admin & Reports','Navy Supply System',0],
 ['Supply Organization, Admin & Reports','Supply Administration',0],
 ['Supply Organization, Admin & Reports','Supply Correspondence & Publications',0]
];

// Prompt, correct response, two distractors. The rows follow studyTopics order.
export const miniQuestions = {
 E5: [
 ['Two fund sources look similar. What should you verify before charging a consumable purchase?', 'The authorized purpose and availability of the assigned funds', 'Which fund has the largest balance', 'Which fund paid the last invoice'],
 ['A requirement changes quantity before ordering. What should you update first?', 'The estimated cost and funds needed for the requirement', 'The receipt date', 'The inventory count'],
 ['A posted charge has the same amount as a second transaction. How do you tell them apart?', 'Match the document numbers and source records', 'Match only the dollar amount', 'Assume the newer posting replaces the first'],
 ['A shelf count disagrees with the stock record. What should you do first?', 'Verify the actual count and check unposted transactions', 'Change the stock balance on sight', 'Discard the count sheet'],
 ['A customer picks up part of an order. How should you record the issue?', 'Post only the quantity actually issued', 'Post the entire requested quantity', 'Record the pickup solely in a personal note'],
 ['A receipt posts to the correct stock number but wrong location. What needs correction?', 'The affected locator record using the verified location', 'The item description alone', 'The procurement priority'],
 ['What ties a carton to its shipment paperwork?', 'A matching shipment or document identifier', 'A familiar-looking box', 'The name of the closest storeroom'],
 ['The packing list shows 12 received, but only 10 arrive. What should you record?', 'The actual quantity and the discrepancy', 'The full quantity shown on the list', 'A new document number with no link to the order'],
 ['Two similar parts have different identifiers. How should they be put away?', 'Use verified, separately identified locations', 'Combine them in a shared unlabeled bin', 'Choose locations by packaging color alone'],
 ['A repair part fits a similar model. What should you verify before requesting it?', 'The approved configuration or allowance for the specific equipment', 'The paint finish', 'The number of vendors selling it'],
 ['A part number and a stock number appear on the same line. What should you do before ordering?', 'Cross-check them in an authorized identification source', 'Use whichever has fewer digits', 'Treat the two identifiers as interchangeable'],
 ['A unit requests six cases but the catalog unit is each. What should you resolve before submitting?', 'The unit-of-issue conversion and requested quantity', 'The recipient’s signature block', 'The shelf label color'],
 ['A status response arrives for an open request. Where should it be recorded?', 'With the original requisition using its document number', 'Under the vendor name only', 'In a new requisition replacing the original'],
 ['A part is unavailable locally. What lets the supply system trace the request?', 'The requisition document number and transaction status', 'The requester’s verbal summary', 'The internal shelf label'],
 ['An incoming watch has a pending receipt discrepancy. What belongs in turnover?', 'The document number, current status, and next action', 'Only the incoming date', 'A note that says to check later'],
 ['A printed procedure and the publication index show different revisions. What should you check?', 'The current authorized revision and applicable changes', 'Which version has more pages', 'Which copy was printed recently']
 ],
 E6: [
 ['A division proposes using leftover funds on an unrelated requirement. What should the reviewer confirm?', 'Purpose, time, and amount availability through the proper authority', 'Whether the balance can be used before closeout', 'Whether a similar vendor was paid before'],
 ['Commitments rise while several planned requirements remain unfunded. What is the best first review?', 'Reconcile commitments and prioritize requirements against available funding', 'Review only paid invoices', 'Approve all planned requirements at once'],
 ['An OPTAR review finds unmatched charges. What makes the reconciliation auditable?', 'Trace each charge to source documents and track unresolved exceptions', 'Net all differences into one entry', 'Close the log when the totals are close'],
 ['Repeated recounts find variances in one location. What should the supervisor do?', 'Trace the pattern through issue, receipt, and locator controls', 'Change every count to the system balance', 'Rotate counters without reviewing records'],
 ['An audit finds a material issue with no evidence of pickup. What should the supervisor do?', 'Trace the issue and obtain or document missing custody evidence', 'File it as delivered based on system status', 'Delete the transaction without review'],
 ['Several locator corrections were posted with no explanation. What improves the control?', 'Require supporting evidence and review of corrections', 'Permit one bulk change without a trail', 'Compare only the total inventory value'],
 ['A shipment exception appears after material leaves custody. What record supports investigation?', 'The shipment identifier, handoff evidence, and exception history', 'An estimate based on the carton count', 'A replacement shipment with no cross-reference'],
 ['One person orders, receives, and clears the discrepancy on the same transaction. What should the supervisor examine?', 'Independent review and separation of duties', 'Whether the order used a familiar vendor', 'Whether the invoice PDF is legible'],
 ['Stowage inspections find recurring unlabeled overflow stock. What addresses the issue?', 'Define approved overflow locations and require locator updates', 'Keep accepting overflow without recording it', 'Inspect only the primary shelf'],
 ['An equipment modification changes the authorized spare. What should happen before routine reorder?', 'Verify the configuration change and reconcile outgoing and replacement items', 'Keep ordering the old item until bins run empty', 'Replace all stock by visual resemblance'],
 ['A catalog cross-reference points to multiple substitutes. What should govern approval?', 'Authorized interchangeability and the recorded equipment requirement', 'The cheapest listing', 'The vendor with the most reviews'],
 ['The same requirement appears on two procurement requests. What should the reviewer do?', 'Reconcile source requests and stop any unsupported duplicate', 'Approve both and resolve at receipt', 'Rename one request and proceed'],
 ['An aging review shows many open requisitions with stale status. What action is appropriate?', 'Assign follow-up, reconcile status, and document dispositions', 'Cancel every open record by age alone', 'Remove aged lines from the report'],
 ['Supply activities report different statuses for the same order. What enables reconciliation?', 'A common document identifier and authoritative transaction history', 'A new number at each activity', 'A copy of the newest email only'],
 ['A watch turnover repeatedly loses open issues. What should the division lead standardize?', 'A turnover record with owners, deadlines, and supporting references', 'Only the outgoing watch signature', 'A verbal summary with no follow-up'],
 ['A local instruction conflicts with a controlling publication. What is the best response?', 'Verify applicability and route the conflict for authorized clarification', 'Use whichever requires less work', 'Allow each shift to decide independently']
 ]
};

const second = {
 E5: [
 ['What should be checked when the intended use of funds is unclear?', 'The designated funding authority and applicable guidance', 'The vendor’s preferred payment method', 'The last storeroom inventory date'],
 ['An estimated cost exceeds the amount available. What should you do?', 'Route the shortfall for review before committing funds', 'Reduce the recorded estimate without support', 'Wait to report it until the invoice arrives'],
 ['What supports a correction to a financial log?', 'The affected transaction identifier and supporting record', 'The initials of the nearest clerk only', 'A new total without transaction detail'],
 ['Why record a recount independently?', 'It provides a separate observation for resolving a variance', 'It forces both counts to agree', 'It replaces all source records'],
 ['A return reverses part of an issue. What should remain traceable?', 'The return quantity and its link to the original issue', 'Only the revised balance', 'Only the name of the return clerk'],
 ['The physical bin is empty after a completed issue. What record should reflect the issue?', 'The stock record and, where applicable, the locator record', 'The vendor directory', 'The annual training roster'],
 ['A shipping label is unreadable. What should you do before release?', 'Verify the shipment against the source paperwork and replace the label', 'Send it with only the destination city', 'Copy the label from the next carton'],
 ['A delivery has visible damage. What is appropriate at receipt?', 'Document damage and segregate the affected material for review', 'Post the material as fully serviceable', 'Remove the damaged packing without recording it'],
 ['What should you verify before moving bulky stock to a new rack?', 'The approved location and storage limits', 'Whether the rack paint matches', 'The order in which requisitions were printed'],
 ['What reference helps match onboard equipment to an authorized spare?', 'The applicable allowance or equipment configuration record', 'A vendor advertisement', 'A prior count sheet alone'],
 ['An item arrives with a mismatched label. What should you do?', 'Hold the item and verify its identity with source documentation', 'Issue it by appearance', 'Relabel it to match the first open request'],
 ['Why confirm the ship-to activity before release of a requisition?', 'To route material to the intended receiving activity', 'To calculate the unit of issue', 'To change the item’s stock number'],
 ['What information helps another watch follow up a delayed order?', 'Document number, latest status, and next follow-up action', 'Only the vendor’s first name', 'Only the date the shift began'],
 ['Which record supports tracing a transfer between supply activities?', 'The linked issue and receipt documentation', 'A general inventory total', 'The course study schedule']
 ],
 E6: [
 ['A purchase spans funding periods. What should be reviewed before approval?', 'The applicable fiscal authority and timing of the requirement', 'Only the delivery estimate', 'The last transaction for the same vendor'],
 ['What is the best basis for reallocating remaining funds?', 'Validated priorities, existing commitments, and authorization', 'Equal shares for every work center', 'The oldest email in the queue'],
 ['What should a lead keep when closing a reconciled exception?', 'The disposition and source evidence for the correction', 'Only the amended ending balance', 'Only a screenshot of the blank log'],
 ['When should a count variance be escalated?', 'When it meets reporting criteria or points to a recurring control failure', 'Only when the system is down', 'Only if every location shows the same discrepancy'],
 ['A material expenditure posts twice. What makes the correction defensible?', 'Document the duplicate and link the authorized correction to its source', 'Clear both entries and recreate a balance', 'Edit the total without recording the cause'],
 ['Stock balances agree but locator records show inconsistent placement. What should the lead verify?', 'Location accuracy and the process used to record moves', 'Only the aggregate quantity', 'Whether shelf labels use the same font'],
 ['What demonstrates custody through a shipment handoff?', 'Identifiable, linked records for release and receipt', 'A draft requisition without shipment data', 'A total carton count without identifiers'],
 ['Which metric can identify a recurring receipt control failure?', 'Repeated discrepancies tied to the same step, source, or location', 'The length of the packing slip', 'The number of pages in the procedure'],
 ['Why review stowage controls after a layout change?', 'To verify access, limits, and locator records still match actual storage', 'To avoid updating the location records', 'To replace the physical count with a floor plan'],
 ['What should a lead do after finding an allowance record inconsistent with installed equipment?', 'Validate the discrepancy and route a documented correction', 'Discard the allowance record', 'Choose a replacement by description alone'],
 ['Two descriptions match but identifiers differ. What should the lead require before substitution?', 'Documented catalog verification and any required approval', 'A matching carton size', 'A handwritten note from the picker'],
 ['Which action strengthens oversight of purchase files?', 'Verify authorization, order, receipt, and reconciliation evidence are linked', 'Review only the cost of the largest item', 'File invoices by date without order identifiers'],
 ['A report lists open orders that were already received. What should the lead do?', 'Reconcile receipt and status records and investigate the posting gap', 'Close every order on the report automatically', 'Discard the report and wait for another'],
 ['What supports reliable reporting between supply activities?', 'Consistent identifiers, transaction dates, and documented exceptions', 'A new numbering scheme for every report', 'An unverified summary of the latest status']
 ]
};
for (const grade of ['E5','E6']) {
  miniQuestions[grade] = [...miniQuestions[grade], ...second[grade]].map((question,index) => ({
    topic:studyTopics[index % studyTopics.length], question:question[0], choices:question.slice(1)
  }));
}

// Coordinates are measured on the original publication page at 370 × 479 display pixels.
export const formPracticePages = {
  'DD 1348-1A': ['ls-c',143,[
    ['Unit of issue',165,252,15,8],['Quantity',181,252,27,8],['Document number',208,252,65,8],
    ['Quantity received',225,324,53,9],['Date received',225,334,53,9],['Received by',225,344,53,9]]],
  'DD 1149': ['ls-c',144,[
    ['From activity',47,181,155,12],['To activity',47,197,155,12],['Item description',53,285,125,10],
    ['Unit of issue',202,285,23,10],['Quantity',226,285,24,10],['Unit price',250,285,28,10],['Amount',285,285,34,10]]],
  'DD 1155': ['ls-c',145,[
    ['Order number',126,116,42,9],['Supplier',75,153,100,14],['Line item',94,271,108,11],
    ['Quantity',205,271,20,11],['Unit price',247,271,28,11],['Extended total',276,271,20,11]]],
  'DD 250': ['ls-c',147,[
    ['Contract or order number',60,79,108,8],['Shipment number',195,79,53,8],['Item description',85,202,102,10],
    ['Quantity inspected',196,202,22,10],['Acceptance remarks',59,350,247,20]]],
  'DD 200': ['ls-c',215,[
    ['Date discovered',243,63,59,8],['Stock number',62,80,57,9],['Item description',122,80,76,9],
    ['Quantity',208,80,18,9],['Circumstances',61,110,243,15],['Corrective action',61,149,243,15]]],
  'DD 1384': ['ls-c',263,[
    ['Transportation control number',39,43,102,9],['Shipment description',39,87,101,10],
    ['Origin activity',142,55,39,9],['Destination activity',231,55,48,9],['Handling notes',37,266,290,10]]],
  'SF 364': ['p485-i9',386,[
    ['Report number',183,78,45,8],['From activity',63,102,104,14],['Shipper',63,128,104,14],
    ['Item and stock number',62,173,76,11],['Quantity shipped',141,172,33,11],['Quantity received',188,172,22,11],
    ['Discrepancy description',62,208,226,13]]],
  'SF 368': ['p485-i9',398,[
    ['Report control number',140,84,51,8],['Originating activity',54,97,128,12],
    ['Stock number',55,184,69,10],['Part number',125,184,70,10],['Defect description',55,309,258,13]]]
};
