import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from '@react-email/components'

type ContactInquiryEmailProps = {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}

export default function ContactInquiryEmail({ name, email, phone, subject, message }: ContactInquiryEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Liên hệ mới: {subject}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>New Contact Inquiry</Heading>
          <Hr style={hr} />
          <Section style={card}>
            <Text style={label}>Name</Text>
            <Text style={value}>{name}</Text>
            <Text style={label}>Email</Text>
            <Text style={value}>{email}</Text>
            {phone ? (
              <>
                <Text style={label}>Phone</Text>
                <Text style={value}>{phone}</Text>
              </>
            ) : null}
            <Text style={label}>Subject</Text>
            <Text style={value}>{subject}</Text>
            <Text style={label}>Message</Text>
            <Text style={value}>{message}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

const main = { backgroundColor: '#f8f3e9', fontFamily: 'Inter, Arial, sans-serif' }
const container = { margin: '0 auto', padding: '24px', maxWidth: '620px' }
const heading = { color: '#2d6a4f', fontSize: '24px', margin: '0 0 12px' }
const hr = { borderColor: '#e0d5c1', margin: '12px 0 20px' }
const card = { backgroundColor: '#fff', border: '1px solid #e0d5c1', borderRadius: '8px', padding: '16px' }
const label = { color: '#6b7280', fontSize: '12px', margin: '10px 0 4px', textTransform: 'uppercase' as const }
const value = { color: '#111827', fontSize: '14px', margin: '0' }
