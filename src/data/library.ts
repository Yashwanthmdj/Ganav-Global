export type CertificateStatus = 'verified' | 'pending' | 'upon_request'

export interface Certificate {
  id: string
  title: string
  authority: string
  number: string | null
  issued: string | null
  expires: string | null
  status: CertificateStatus
  filePath: string | null
  note: string
  sortOrder: number
}

export const certificates: Certificate[] = [
  {
    id: 'fssai',
    title: 'FSSAI licence',
    authority: 'Food Safety and Standards Authority of India',
    number: null,
    issued: null,
    expires: null,
    status: 'pending',
    filePath: null,
    note: 'The licence will be shown here only after the document is uploaded and marked verified. No number is displayed until then.',
    sortOrder: 1,
  },
  {
    id: 'iec',
    title: 'Importer Exporter Code',
    authority: 'Directorate General of Foreign Trade',
    number: null,
    issued: null,
    expires: null,
    status: 'pending',
    filePath: null,
    note: 'The IEC will be published after the registration document is uploaded and reviewed.',
    sortOrder: 2,
  },
  {
    id: 'cres',
    title: 'Spices Board CRES',
    authority: 'Spices Board of India',
    number: null,
    issued: null,
    expires: null,
    status: 'pending',
    filePath: null,
    note: 'Certificate of Registration as Exporter of Spices, where it applies to the shipment, is published only from the uploaded document.',
    sortOrder: 3,
  },
  {
    id: 'apeda',
    title: 'APEDA registration',
    authority: 'Agricultural and Processed Food Products Export Development Authority',
    number: null,
    issued: null,
    expires: null,
    status: 'upon_request',
    filePath: null,
    note: 'Shown only where APEDA registration applies to the product and a current document has been verified. It is not claimed by default.',
    sortOrder: 4,
  },
  {
    id: 'coa',
    title: 'Certificate of Analysis',
    authority: 'Independent laboratory, named on the report',
    number: null,
    issued: null,
    expires: null,
    status: 'upon_request',
    filePath: null,
    note: 'A Certificate of Analysis is issued for a batch, not held as a permanent company certificate. Ask for the format with your inquiry.',
    sortOrder: 5,
  },
  {
    id: 'lab',
    title: 'Laboratory accreditation',
    authority: 'The laboratory named on the test report',
    number: null,
    issued: null,
    expires: null,
    status: 'upon_request',
    filePath: null,
    note: 'Accreditation belongs to the laboratory, not to this website. The scope is taken from the report supplied with the batch.',
    sortOrder: 6,
  },
  {
    id: 'iso',
    title: 'ISO certification',
    authority: 'Accredited certification body, once appointed',
    number: null,
    issued: null,
    expires: null,
    status: 'upon_request',
    filePath: null,
    note: 'ISO certification is not displayed as held. A certificate appears here only after upload and verification.',
    sortOrder: 7,
  },
  {
    id: 'organic',
    title: 'Organic certification',
    authority: 'Approved organic certification body, where applicable',
    number: null,
    issued: null,
    expires: null,
    status: 'upon_request',
    filePath: null,
    note: 'Organic status is not claimed for the catalogue. It is confirmed product by product, and only a verified certificate is shown.',
    sortOrder: 8,
  },
  {
    id: 'halal',
    title: 'Halal certification',
    authority: 'Halal certification body, where applicable',
    number: null,
    issued: null,
    expires: null,
    status: 'upon_request',
    filePath: null,
    note: 'Halal certification is not claimed by default. A current certificate can be requested and, once verified, published here.',
    sortOrder: 9,
  },
]

export const documentCategories = [
  'Company Profile',
  'Product Catalog',
  'Technical Data Sheets',
  'Product Specifications',
  'Certificate of Analysis',
  'Packaging Specifications',
  'Quality Assurance Documents',
  'Export Documentation',
] as const

export type DocumentCategory = (typeof documentCategories)[number]
export type DocumentVisibility = 'public' | 'private' | 'upon_request'

export interface LibraryDocument {
  id: string
  title: string
  category: DocumentCategory
  summary: string
  visibility: DocumentVisibility
  filePath: string | null
  sortOrder: number
}

export const documents: LibraryDocument[] = documentCategories.map((category, index) => ({
  id: category.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  title: category,
  category,
  summary:
    category === 'Certificate of Analysis'
      ? 'Batch certificates are prepared for a shipment. A blank format can be requested; results are not stored as a public file.'
      : `${category} is released to a buyer when it is relevant to an inquiry or an order. It is not offered as an open download until a file is uploaded and its visibility is set.`,
  visibility: 'upon_request',
  filePath: null,
  sortOrder: index + 1,
}))
