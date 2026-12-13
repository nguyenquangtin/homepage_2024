import { Flex, Link, Text, useColorModeValue } from '@chakra-ui/react'
import {
  IoLogoLinkedin,
  IoLogoInstagram,
  IoLogoGithub,
  IoLogoRss,
  IoMail
} from 'react-icons/io5'
import { FaXTwitter } from 'react-icons/fa6'
import {
  LINKEDIN_URL,
  GITHUB_URL,
  TWITTER_URL,
  INSTAGRAM_URL,
  BLOG_URL,
  EMAIL,
  EMAIL_URL
} from '../lib/social-profile-urls'
import { PROTOSS_CYAN, PROTOSS_CYAN_RGB } from '../lib/site-design-tokens'

const SOCIAL_LINKS = [
  { icon: <IoLogoLinkedin />, label: 'LinkedIn', href: LINKEDIN_URL },
  { icon: <IoLogoGithub />, label: '@nguyenquangtin', href: GITHUB_URL },
  { icon: <FaXTwitter />, label: '@nguyenquangtin', href: TWITTER_URL },
  { icon: <IoLogoInstagram />, label: '@tonytinnguyen', href: INSTAGRAM_URL },
  { icon: <IoLogoRss />, label: 'Blog · coderhorizon.com', href: BLOG_URL },
  { icon: <IoMail />, label: EMAIL, href: EMAIL_URL }
]

// Pill links to Tony's profiles and email (shown on /about)
const SocialLinksRow = () => {
  const cardBg = useColorModeValue('white', 'whiteAlpha.50')
  const cardBorder = useColorModeValue('gray.200', 'whiteAlpha.100')

  return (
    <Flex gap={3} wrap="wrap" mt={2}>
      {SOCIAL_LINKS.map(({ icon, label, href }) => (
        <Link
          key={href}
          href={href}
          isExternal={!href.startsWith('mailto:')}
          _hover={{ textDecoration: 'none' }}
        >
          <Flex
            align="center"
            gap={2}
            px={3}
            py={2}
            borderRadius="lg"
            border="1px solid"
            borderColor={cardBorder}
            bg={cardBg}
            fontSize="sm"
            fontWeight={500}
            _hover={{
              borderColor: PROTOSS_CYAN,
              boxShadow: `0 0 14px rgba(${PROTOSS_CYAN_RGB}, 0.35)`
            }}
            transition="border-color 0.2s, box-shadow 0.2s"
            cursor="pointer"
          >
            {icon}
            <Text>{label}</Text>
          </Flex>
        </Link>
      ))}
    </Flex>
  )
}

export default SocialLinksRow
