import React from 'react'
import type { Metadata } from 'next'
import PillarCardGrid, { PillarCard } from '@/components/pillar-card-grid'
import researchPlaceholder from "@/assets/images/Mpox.jpg";
import digitalHealthReadinessReport from "@/assets/images/the_state_of_digital_health_readines_in_the_african_health_workforce_report_2026.png";
import digitalHealthliteracyframework from "@/assets/images/digital-health-literacy-framework.jpeg";
import multisectoralApproach from "@/assets/images/multi-sectoral-workforce-readiness-africa-on-digital-health.jpg";
import frontlineIntelligenceReport from "@/assets/images/frontline-intelligence-report-2026.jpg";


export const metadata: Metadata = {
  title: "Implementation Research | InnovateHealth Africa",
  description:
    "Scientific evidence on how digital health is experienced across African health systems, turning insight into stronger programmes, policies, and investment.",
};

const cards: PillarCard[] = [
  {
    id: 'digital-health-literacy-competency-framework',
    title:
      'Digital Health Literacy Competency Framework for Frontline Healthcare Professionals in Africa',
    description:
      'This Framework defines the digital health competencies frontline healthcare professionals need to practise safely and effectively in digitally enabled care, providing a common reference for workforce education, professional development and digital health planning across Africa.',
    image: digitalHealthliteracyframework,
    externalLink: { label: "Read the Report", href: "https://zenodo.org/records/23693343?token=eyJhbGciOiJIUzUxMiJ9.eyJpZCI6ImU5NjhjZWRiLWIwNjQtNDQ1Zi04NjhmLWQ1ZWMwMDNkZTcyOSIsImRhdGEiOnt9LCJyYW5kb20iOiIyNWVjMzA4ZmU0ZjA1NzYxYzU3NGQ2ZTM2OTNlZDg0MCJ9.EpCws7F2xVzQqagP6v0xQo5yJqaIfHXhhXcemVXwR2GLppM2TJK6c59P_iRPULxP0vsC4v6O52eTQn_XhEBDAw" },
    readMoreHref: "https://zenodo.org/records/23693343?token=eyJhbGciOiJIUzUxMiJ9.eyJpZCI6ImU5NjhjZWRiLWIwNjQtNDQ1Zi04NjhmLWQ1ZWMwMDNkZTcyOSIsImRhdGEiOnt9LCJyYW5kb20iOiIyNWVjMzA4ZmU0ZjA1NzYxYzU3NGQ2ZTM2OTNlZDg0MCJ9.EpCws7F2xVzQqagP6v0xQo5yJqaIfHXhhXcemVXwR2GLppM2TJK6c59P_iRPULxP0vsC4v6O52eTQn_XhEBDAw",
  },
  {
    id: 'digital-health-readiness-report-2026',
    title:
      'The State of Digital Health Readiness in the African Health Workforce Report - 2026',
    description:
      'The first comprehensive, evidence-based assessment of digital health readiness among health workers across Sub-Saharan Africa. Drawing on global health workforce indices, national digital health strategies, and peer-reviewed literature spanning 48 countries, this inaugural report maps the structural conditions shaping workforce readiness and synthesises what the empirical evidence reveals about how health workers across the region are engaging with digital health in practice. Essential reading for policymakers, health workforce planners, digital health implementers, and the global health investment community.',
    image: digitalHealthReadinessReport,
    externalLink: { label: "Read the Report", href: "https://zenodo.org/records/22009775?token=eyJhbGciOiJIUzUxMiJ9.eyJpZCI6IjFjYzhlNzFmLTNlYjgtNDkyMC04MDViLWU5OThiMDU2MDU3OSIsImRhdGEiOnt9LCJyYW5kb20iOiJiY2YyNWQ1OGNlYjVmOGI1YjYwMzNhNzgyNzgzNDQzNyJ9.iDSRug3_rxo9FBynQltZUja9B4rZPERdaguGhAyF8WMP6UJBedEdEcen-7mNk7XSKRDZyKt0nuyJP5JuPoGLWg" },
    readMoreHref: "https://zenodo.org/records/22009775?token=eyJhbGciOiJIUzUxMiJ9.eyJpZCI6IjFjYzhlNzFmLTNlYjgtNDkyMC04MDViLWU5OThiMDU2MDU3OSIsImRhdGEiOnt9LCJyYW5kb20iOiJiY2YyNWQ1OGNlYjVmOGI1YjYwMzNhNzgyNzgzNDQzNyJ9.iDSRug3_rxo9FBynQltZUja9B4rZPERdaguGhAyF8WMP6UJBedEdEcen-7mNk7XSKRDZyKt0nuyJP5JuPoGLWg",
  },
  {
    id: 'ai-diagnostic-review',
    title:
      'AI-Powered Diagnostic Tools for Infectious Diseases in Low-Resource Settings: A Comprehensive Review',
    description:
      'A comprehensive review of how AI-powered diagnostic tools are being designed, deployed, and evaluated for infectious diseases in low-resource healthcare settings across Africa.',
    image: researchPlaceholder,
    externalLink: { label: "Read More", href: "https://preprints.jmir.org/preprint/84758" },
  },
  {
    id: 'multisectoral-approach-to-digital-health-workforce-readiness-in-africa',
    title:
      'Advancing a Multisectoral Approach to Digital Health Workforce Readiness in Africa: A Technical Dialogue Communiqué',
    description:
      'A policy communiqué synthesising expert deliberations on digital health workforce readiness in Africa, outlining six strategic priorities and a multisectoral call to action to strengthen workforce competencies, institutional capacity, sustainabile investment and accountability for digital transfomation.',
    image: multisectoralApproach,
    externalLink: { label: "Read More", href: "https://doi.org/10.5281/zenodo.24463089" },
  },
  {
    id: 'frontline-intelligence-report-2026',
    title:
      'Frontline Intelligence Report, 2026',
    description:
      'A multi-country report synthesising 78 frontline healthcare delivery chalenges identified by 28 Africa Healthcare Innovation Fellowship (AHIF) fellows across 10 Sub-Saharan African countries. It provides practitioner-led intelligence on systemic and operational gaps to inform digital health innovation, policy, impelementation research and health system strenthening.',
    image: frontlineIntelligenceReport,
    externalLink: { label: "Read More", href: "https://doi.org/10.5281/zenodo.24121003" },
  }
]

const Page = () => <PillarCardGrid title="Our Research" cards={cards} />

export default Page
