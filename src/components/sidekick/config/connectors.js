/**
 * Copyright IBM Corp. 2025
 *
 * Full connector catalog sourced from IBM App Connect / IBM Automation Explorer.
 * Each entry: { id, label, subtitle, color, category, popular }
 * popular: true → shown in the default palette Connectors section.
 */

export const CONNECTORS = [
  // ── CRM ──────────────────────────────────────────────────────────────────────
  { id: 'salesforce',      label: 'Salesforce',             subtitle: 'CRM',              color: '#00A1E0', category: 'CRM',                popular: true  },
  { id: 'hubspot',         label: 'HubSpot',                subtitle: 'CRM',              color: '#FF7A59', category: 'CRM',                popular: true  },
  { id: 'dynamics-crm',   label: 'MS Dynamics CRM',        subtitle: 'CRM',              color: '#0078D4', category: 'CRM',                popular: false },
  { id: 'insightly',       label: 'Insightly',              subtitle: 'CRM',              color: '#E85B2E', category: 'CRM',                popular: false },
  { id: 'zoho-crm',        label: 'Zoho CRM',               subtitle: 'CRM',              color: '#E42527', category: 'CRM',                popular: false },
  { id: 'workday',         label: 'Workday',                subtitle: 'HR & CRM',         color: '#F5821F', category: 'CRM',                popular: false },
  { id: 'oracle-crm',      label: 'Oracle CRM On-Demand',  subtitle: 'CRM',              color: '#C74634', category: 'CRM',                popular: false },
  { id: 'sap-c4c',         label: 'SAP Cloud for Customer', subtitle: 'CRM',             color: '#0070F2', category: 'CRM',                popular: false },

  // ── Cloud & Storage ───────────────────────────────────────────────────────────
  { id: 'amazon-s3',       label: 'Amazon S3',              subtitle: 'Cloud storage',    color: '#FF9900', category: 'Cloud & Storage',    popular: true  },
  { id: 'amazon-sqs',      label: 'Amazon SQS',             subtitle: 'Message queue',    color: '#FF9900', category: 'Cloud & Storage',    popular: true  },
  { id: 'amazon-sns',      label: 'Amazon SNS',             subtitle: 'Notifications',    color: '#FF9900', category: 'Cloud & Storage',    popular: false },
  { id: 'amazon-eventbridge', label: 'Amazon EventBridge', subtitle: 'Event bus',        color: '#FF9900', category: 'Cloud & Storage',    popular: false },
  { id: 'amazon-dynamodb', label: 'Amazon DynamoDB',        subtitle: 'NoSQL database',   color: '#FF9900', category: 'Cloud & Storage',    popular: false },
  { id: 'amazon-ec2',      label: 'Amazon EC2',             subtitle: 'Compute',          color: '#FF9900', category: 'Cloud & Storage',    popular: false },
  { id: 'amazon-kinesis',  label: 'Amazon Kinesis',         subtitle: 'Data streaming',   color: '#FF9900', category: 'Cloud & Storage',    popular: false },
  { id: 'amazon-lambda',   label: 'Amazon Lambda',          subtitle: 'Serverless',       color: '#FF9900', category: 'Cloud & Storage',    popular: false },
  { id: 'amazon-cloudwatch', label: 'Amazon CloudWatch',   subtitle: 'Monitoring',       color: '#FF9900', category: 'Cloud & Storage',    popular: false },
  { id: 'amazon-rds',      label: 'Amazon RDS',             subtitle: 'Relational DB',    color: '#FF9900', category: 'Cloud & Storage',    popular: false },
  { id: 'amazon-ses',      label: 'Amazon SES',             subtitle: 'Email sending',    color: '#FF9900', category: 'Cloud & Storage',    popular: false },
  { id: 'google-cloud-storage', label: 'Google Cloud Storage', subtitle: 'Cloud storage', color: '#4285F4', category: 'Cloud & Storage',   popular: false },
  { id: 'azure-blob',      label: 'Azure Blob Storage',     subtitle: 'Cloud storage',    color: '#0078D4', category: 'Cloud & Storage',    popular: false },
  { id: 'ibm-cos',         label: 'IBM Cloud Object Storage', subtitle: 'Cloud storage',  color: '#0F62FE', category: 'Cloud & Storage',   popular: false },
  { id: 'box',             label: 'Box',                    subtitle: 'Cloud storage',    color: '#0061D5', category: 'Cloud & Storage',    popular: false },
  { id: 'dropbox',         label: 'Dropbox',                subtitle: 'Cloud storage',    color: '#0061FF', category: 'Cloud & Storage',    popular: false },
  { id: 'google-drive',    label: 'Google Drive',           subtitle: 'Cloud storage',    color: '#4285F4', category: 'Cloud & Storage',    popular: false },
  { id: 'onedrive',        label: 'OneDrive',               subtitle: 'Cloud storage',    color: '#0078D4', category: 'Cloud & Storage',    popular: false },
  { id: 'sharepoint',      label: 'Microsoft SharePoint',   subtitle: 'Document mgmt',    color: '#0078D4', category: 'Cloud & Storage',    popular: false },

  // ── Communication ─────────────────────────────────────────────────────────────
  { id: 'slack',           label: 'Slack',                  subtitle: 'Messaging',        color: '#4A154B', category: 'Communication',      popular: true  },
  { id: 'ms-teams',        label: 'Microsoft Teams',        subtitle: 'Collaboration',    color: '#5B5EA6', category: 'Communication',      popular: true  },
  { id: 'gmail',           label: 'Gmail',                  subtitle: 'Email',            color: '#EA4335', category: 'Communication',      popular: true  },
  { id: 'google-chat',     label: 'Google Chat',            subtitle: 'Messaging',        color: '#1A73E8', category: 'Communication',      popular: false },
  { id: 'ms-exchange',     label: 'Microsoft Exchange',     subtitle: 'Email',            color: '#0078D4', category: 'Communication',      popular: false },
  { id: 'email',           label: 'Email',                  subtitle: 'SMTP / IMAP',      color: '#6929C4', category: 'Communication',      popular: false },
  { id: 'yammer',          label: 'Yammer',                 subtitle: 'Enterprise social', color: '#106EBE', category: 'Communication',     popular: false },
  { id: 'infobip',         label: 'Infobip',                subtitle: 'SMS / messaging',  color: '#F4401A', category: 'Communication',      popular: false },

  // ── Databases ─────────────────────────────────────────────────────────────────
  { id: 'postgres',        label: 'PostgreSQL',             subtitle: 'Database',         color: '#336791', category: 'Databases',          popular: true  },
  { id: 'ibm-db2',         label: 'IBM Db2',                subtitle: 'Database',         color: '#0F62FE', category: 'Databases',          popular: false },
  { id: 'oracle-db',       label: 'Oracle Database',        subtitle: 'Database',         color: '#C74634', category: 'Databases',          popular: false },
  { id: 'bigquery',        label: 'Google BigQuery',        subtitle: 'Data warehouse',   color: '#4285F4', category: 'Databases',          popular: false },
  { id: 'snowflake',       label: 'Snowflake',              subtitle: 'Data warehouse',   color: '#29B5E8', category: 'Databases',          popular: false },
  { id: 'couchbase',       label: 'Couchbase',              subtitle: 'NoSQL database',   color: '#EA2328', category: 'Databases',          popular: false },
  { id: 'redis',           label: 'Redis Cache',            subtitle: 'Cache / store',    color: '#DC382D', category: 'Databases',          popular: false },
  { id: 'cloudant',        label: 'IBM Cloudant',           subtitle: 'NoSQL database',   color: '#0F62FE', category: 'Databases',          popular: false },
  { id: 'databricks',      label: 'Databricks',             subtitle: 'Data lakehouse',   color: '#FF3621', category: 'Databases',          popular: false },
  { id: 'astra-db',        label: 'Astra DB',               subtitle: 'Vector database',  color: '#6B48FF', category: 'Databases',          popular: false },

  // ── Productivity ──────────────────────────────────────────────────────────────
  { id: 'jira',            label: 'Jira',                   subtitle: 'Issue tracking',   color: '#0052CC', category: 'Productivity',       popular: true  },
  { id: 'asana',           label: 'Asana',                  subtitle: 'Project mgmt',     color: '#F06A6A', category: 'Productivity',       popular: false },
  { id: 'trello',          label: 'Trello',                 subtitle: 'Kanban boards',    color: '#0079BF', category: 'Productivity',       popular: false },
  { id: 'monday',          label: 'monday.com',             subtitle: 'Work mgmt',        color: '#F04095', category: 'Productivity',       popular: false },
  { id: 'wrike',           label: 'Wrike',                  subtitle: 'Project mgmt',     color: '#00A65A', category: 'Productivity',       popular: false },
  { id: 'confluence',      label: 'Confluence',             subtitle: 'Wiki / docs',      color: '#172B4D', category: 'Productivity',       popular: false },
  { id: 'ms-todo',         label: 'Microsoft To Do',        subtitle: 'Task mgmt',        color: '#0078D4', category: 'Productivity',       popular: false },
  { id: 'calendly',        label: 'Calendly',               subtitle: 'Scheduling',       color: '#006BFF', category: 'Productivity',       popular: false },
  { id: 'surveymonkey',    label: 'SurveyMonkey',           subtitle: 'Surveys',          color: '#00BF6F', category: 'Productivity',       popular: false },
  { id: 'eventbrite',      label: 'Eventbrite',             subtitle: 'Events',           color: '#F05537', category: 'Productivity',       popular: false },
  { id: 'google-tasks',    label: 'Google Tasks',           subtitle: 'Task mgmt',        color: '#4285F4', category: 'Productivity',       popular: false },
  { id: 'google-calendar', label: 'Google Calendar',        subtitle: 'Scheduling',       color: '#4285F4', category: 'Productivity',       popular: false },

  // ── Development ───────────────────────────────────────────────────────────────
  { id: 'github',          label: 'GitHub',                 subtitle: 'Source control',   color: '#24292E', category: 'Development',        popular: true  },
  { id: 'gitlab',          label: 'GitLab',                 subtitle: 'Source control',   color: '#FC6D26', category: 'Development',        popular: false },
  { id: 'jenkins',         label: 'Jenkins',                subtitle: 'CI/CD',            color: '#D33833', category: 'Development',        popular: false },
  { id: 'sftp',            label: 'SFTP',                   subtitle: 'File transfer',    color: '#525252', category: 'Development',        popular: false },
  { id: 'ldap',            label: 'LDAP',                   subtitle: 'Directory',        color: '#6929C4', category: 'Development',        popular: false },
  { id: 'ms-ad',           label: 'Microsoft Active Directory', subtitle: 'Identity',     color: '#0078D4', category: 'Development',        popular: false },
  { id: 'ms-entra',        label: 'Microsoft Entra ID',     subtitle: 'Identity',         color: '#0078D4', category: 'Development',        popular: false },
  { id: 'webhook',         label: 'Webhook',                subtitle: 'Event trigger',    color: '#198038', category: 'Development',        popular: true  },
  { id: 'rest',            label: 'REST API',               subtitle: 'HTTP endpoint',    color: '#6929C4', category: 'Development',        popular: true  },

  // ── Marketing & Commerce ──────────────────────────────────────────────────────
  { id: 'mailchimp',       label: 'Mailchimp',              subtitle: 'Email marketing',  color: '#FFE01B', category: 'Marketing & Commerce', popular: false },
  { id: 'marketo',         label: 'Marketo',                subtitle: 'Marketing auto.',  color: '#5C4EE5', category: 'Marketing & Commerce', popular: false },
  { id: 'google-analytics', label: 'Google Analytics',     subtitle: 'Web analytics',    color: '#E37400', category: 'Marketing & Commerce', popular: false },
  { id: 'shopify',         label: 'Shopify',                subtitle: 'E-commerce',       color: '#96BF48', category: 'Marketing & Commerce', popular: false },
  { id: 'magento',         label: 'Magento',                subtitle: 'E-commerce',       color: '#EE672F', category: 'Marketing & Commerce', popular: false },
  { id: 'square',          label: 'Square',                 subtitle: 'Payments',         color: '#3E4348', category: 'Marketing & Commerce', popular: false },
  { id: 'wordpress',       label: 'WordPress',              subtitle: 'CMS',              color: '#21759B', category: 'Marketing & Commerce', popular: false },

  // ── Enterprise & ERP ──────────────────────────────────────────────────────────
  { id: 'servicenow',      label: 'ServiceNow',             subtitle: 'ITSM',             color: '#62D84E', category: 'Enterprise & ERP',   popular: false },
  { id: 'sap-successfactors', label: 'SAP SuccessFactors', subtitle: 'HR management',    color: '#0070F2', category: 'Enterprise & ERP',   popular: false },
  { id: 'sap-ariba',       label: 'SAP Ariba',              subtitle: 'Procurement',      color: '#0070F2', category: 'Enterprise & ERP',   popular: false },
  { id: 'oracle-ebs',      label: 'Oracle EBS',             subtitle: 'ERP',              color: '#C74634', category: 'Enterprise & ERP',   popular: false },
  { id: 'ibm-maximo',      label: 'IBM Maximo',             subtitle: 'Asset mgmt',       color: '#0F62FE', category: 'Enterprise & ERP',   popular: false },
  { id: 'watson-discovery', label: 'IBM Watson Discovery',  subtitle: 'AI search',        color: '#0F62FE', category: 'Enterprise & ERP',   popular: false },
  { id: 'watsonx-ai',      label: 'IBM watsonx.ai',         subtitle: 'AI / LLM',         color: '#0F62FE', category: 'Enterprise & ERP',   popular: false },
  { id: 'docusign',        label: 'Docusign',               subtitle: 'e-Signatures',     color: '#FFCC00', category: 'Enterprise & ERP',   popular: false },
  { id: 'zendesk',         label: 'Zendesk',                subtitle: 'Customer support', color: '#03363D', category: 'Enterprise & ERP',   popular: false },
  { id: 'coupa',           label: 'Coupa',                  subtitle: 'Spend mgmt',       color: '#E2231A', category: 'Enterprise & ERP',   popular: false },
];

export const POPULAR_CONNECTORS = CONNECTORS.filter(c => c.popular);

export const CONNECTOR_CATEGORIES = [...new Set(CONNECTORS.map(c => c.category))];
