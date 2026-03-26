import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from '@react-email/components'

type BookingConfirmedEmailProps = {
  studentName: string
  classTitle: string
  sessionDate: string
  sessionTime: string
  format: string
  zoomLink?: string | null
  location?: string | null
}

export default function BookingConfirmedEmail({
  studentName,
  classTitle,
  sessionDate,
  sessionTime,
  format,
  zoomLink,
  location,
}: BookingConfirmedEmailProps) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://mytramyoga.com'

  return (
    <Html>
      <Head />
      <Preview>Đặt chỗ thành công – {classTitle}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={logo}>My Trầm Yoga</Heading>
          <Hr style={hr} />

          <Text style={greeting}>Xin chào {studentName},</Text>
          <Text style={paragraph}>
            Bạn đã đặt chỗ thành công cho lớp học bên dưới:
          </Text>

          <Section style={card}>
            <Text style={cardTitle}>{classTitle}</Text>
            <Text style={cardDetail}>📅 {sessionDate}</Text>
            <Text style={cardDetail}>🕐 {sessionTime}</Text>
            <Text style={cardDetail}>
              📍 {format === 'online' ? 'Online (Zoom)' : location ?? 'Tại phòng tập'}
            </Text>
            {format === 'online' && zoomLink && (
              <Button style={button} href={zoomLink}>
                Vào phòng Zoom
              </Button>
            )}
          </Section>

          <Text style={paragraph}>
            ⚠️ Lưu ý: Bạn có thể hủy đặt chỗ trước 2 giờ so với giờ bắt đầu để được
            hoàn credit.
          </Text>

          <Button style={button} href={`${appUrl}/learn/schedule/bookings`}>
            Xem lịch đặt chỗ
          </Button>

          <Hr style={hr} />
          <Text style={footer}>
            My Trầm Yoga · <Link href={`${appUrl}`}>mytramyoga.com</Link>
          </Text>
        </Container>
      </Body>
    </Html>
  )
}

const main = {
  backgroundColor: '#f8f3e9',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
}

const container = {
  margin: '0 auto',
  padding: '40px 20px',
  maxWidth: '560px',
}

const logo = {
  color: '#2D6A4F',
  fontSize: '24px',
  fontWeight: '600' as const,
  textAlign: 'center' as const,
  margin: '0 0 20px',
}

const hr = {
  borderColor: '#e0d5c1',
  margin: '20px 0',
}

const greeting = {
  fontSize: '16px',
  color: '#1F2937',
}

const paragraph = {
  fontSize: '14px',
  lineHeight: '24px',
  color: '#4B5563',
}

const card = {
  backgroundColor: '#ffffff',
  borderRadius: '8px',
  padding: '20px',
  margin: '16px 0',
  border: '1px solid #e0d5c1',
}

const cardTitle = {
  fontSize: '18px',
  fontWeight: '600' as const,
  color: '#2D6A4F',
  margin: '0 0 12px',
}

const cardDetail = {
  fontSize: '14px',
  color: '#4B5563',
  margin: '4px 0',
}

const button = {
  backgroundColor: '#2D6A4F',
  borderRadius: '6px',
  color: '#ffffff',
  fontSize: '14px',
  fontWeight: '600' as const,
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'block',
  padding: '12px 24px',
  margin: '16px 0',
}

const footer = {
  color: '#9CA3AF',
  fontSize: '12px',
  textAlign: 'center' as const,
}
