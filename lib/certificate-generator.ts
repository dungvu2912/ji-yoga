import { renderToBuffer } from '@react-pdf/renderer'
import { createElement } from 'react'

import CertPdf from '@/components/certificate/cert-pdf'
import { createAdminClient } from '@/lib/supabase-admin'
import type { CertificateTemplate } from '@/types/database'

export type GenerateCertParams = {
  studentName: string
  cohortName: string
  cohortStartDate: string
  cohortEndDate: string
  certNumber: string
  issuedDate: string
  verifyUrl: string
  template: CertificateTemplate
}

export async function generateCertPdf(params: GenerateCertParams): Promise<Buffer> {
  const element = createElement(CertPdf, params)
  const buffer = await renderToBuffer(element as any)
  return Buffer.from(buffer)
}

export async function uploadCertPdf(
  buffer: Buffer,
  certNumber: string
): Promise<string> {
  const admin = createAdminClient()

  const fileName = `certificates/${certNumber.replace(/\s+/g, '_')}.pdf`

  const { error } = await admin.storage
    .from('certificates')
    .upload(fileName, buffer, {
      contentType: 'application/pdf',
      upsert: true,
    })

  if (error) {
    throw new Error(`Failed to upload certificate PDF: ${error.message}`)
  }

  const { data: urlData } = admin.storage
    .from('certificates')
    .getPublicUrl(fileName)

  return urlData.publicUrl
}

export async function generateAndUploadCert(
  params: GenerateCertParams
): Promise<string> {
  const buffer = await generateCertPdf(params)
  const pdfUrl = await uploadCertPdf(buffer, params.certNumber)
  return pdfUrl
}
