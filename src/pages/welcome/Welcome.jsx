/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Grid, Column, Tile, Tag } from '@carbon/react';
import {
  ArrowRight,
  Collaborate,
  DataTable,
  ChartMultitype,
  Sql,
  CircleFill,
} from '@carbon/icons-react';
import { PageLayout } from '../../layouts/page-layout.jsx';

// The styles are imported into index.scss by default.
// import './welcome.scss';

const Welcome = () => {
  return (
    <PageLayout className="cs--welcome" fallback={<p>Loading...</p>}>
      {/* Top section — hero + feature cards, SVG illustration background */}
      <div className="cs--wxd-top-section">
        {/* Hero */}
        <div className="cs--wxd-hero">
          <Grid>
            <Column sm={4} md={6} lg={10}>
              <h1 className="cs--wxd-hero__title">Welcome, Miroslav Azis.</h1>
              <p className="cs--wxd-hero__subtitle">
                You are logged in for an hour.
              </p>
            </Column>
          </Grid>
        </div>

        {/* Feature cards — lg={3} each leaves 4 cols for the illustration */}
        <Grid className="cs--wxd-features">
          <Column sm={4} md={4} lg={3}>
            <Tile className="cs--wxd-feature-tile">
              <Collaborate size={24} className="cs--wxd-feature-tile__icon" />
              <p className="cs--wxd-feature-tile__title">
                Architect your lakehouse
              </p>
              <p className="cs--wxd-feature-tile__body">
                Define and associate infrastructure components to make your data
                queryable.
              </p>
              <a href="#" className="cs--wxd-feature-tile__link">
                Infrastructure manager <ArrowRight size={16} />
              </a>
            </Tile>
          </Column>

          <Column sm={4} md={4} lg={3}>
            <Tile className="cs--wxd-feature-tile">
              <DataTable size={24} className="cs--wxd-feature-tile__icon" />
              <p className="cs--wxd-feature-tile__title">
                Ingest data to your lakeh…
              </p>
              <p className="cs--wxd-feature-tile__body">
                Move data from your source systems into the lakehouse storage.
              </p>
              <a href="#" className="cs--wxd-feature-tile__link">
                Data ingestion <ArrowRight size={16} />
              </a>
            </Tile>
          </Column>

          <Column sm={4} md={4} lg={3}>
            <Tile className="cs--wxd-feature-tile">
              <Sql size={24} className="cs--wxd-feature-tile__icon" />
              <p className="cs--wxd-feature-tile__title">Work with your data</p>
              <p className="cs--wxd-feature-tile__body">
                Build and run queries against your data, monitor their progress,
                and save them for reuse.
              </p>
              <a href="#" className="cs--wxd-feature-tile__link">
                Query workspace <ArrowRight size={16} />
              </a>
            </Tile>
          </Column>

          <Column sm={4} md={4} lg={3}>
            <Tile className="cs--wxd-feature-tile">
              <ChartMultitype
                size={24}
                className="cs--wxd-feature-tile__icon"
              />
              <p className="cs--wxd-feature-tile__title">
                Break down the data silos
              </p>
              <p className="cs--wxd-feature-tile__body">
                Work with your data in data visualization tools or your IDE.
              </p>
              <a href="#" className="cs--wxd-feature-tile__link">
                BI tools <ArrowRight size={16} />
              </a>
              <a href="#" className="cs--wxd-feature-tile__link">
                VS Code <ArrowRight size={16} />
              </a>
            </Tile>
          </Column>
        </Grid>
      </div>

      {/* Bottom panels */}
      <Grid className="cs--wxd-panels">
        {/* Welcome panel */}
        <Column sm={4} md={4} lg={4}>
          <Tile className="cs--wxd-panel cs--wxd-panel--blue">
            <p className="cs--wxd-panel__title">Welcome to IBM watsonx.data</p>
            <p className="cs--wxd-panel__body">
              Browse the recommended resources below to get up to speed quickly,
              catch up on what&rsquo;s new, and discover what you can achieve
              through integration with the watsonx.data API suite.
            </p>
            <p className="cs--wxd-panel__subtitle">Recommended resources</p>
            <ul className="cs--wxd-panel__links">
              <li>
                <a href="#">FAQs</a>
              </li>
              <li>
                <a href="#">What&rsquo;s new</a>
              </li>
              <li>
                <a href="#">API Specs</a>
              </li>
              <li>
                <a href="#">What&rsquo;s new (Technology preview)</a>
              </li>
            </ul>
            <a href="#" className="cs--wxd-panel__footer-link">
              View full documentation{' '}
              <span className="cs--wxd-panel__ext-icon">&#8599;</span>
            </a>
          </Tile>
        </Column>

        {/* Infrastructure components */}
        <Column sm={4} md={4} lg={4}>
          <Tile className="cs--wxd-panel">
            <p className="cs--wxd-panel__title">
              Infrastructure components{' '}
              <span className="cs--wxd-panel__count">8</span>
            </p>
            <div className="cs--wxd-infra-grid">
              <div className="cs--wxd-infra-item">
                <span className="cs--wxd-infra-item__dot cs--wxd-infra-item__dot--blue" />
                <span className="cs--wxd-infra-item__label">
                  Engines / Services
                </span>
                <span className="cs--wxd-infra-item__value">2</span>
              </div>
              <div className="cs--wxd-infra-item">
                <span className="cs--wxd-infra-item__dot cs--wxd-infra-item__dot--purple" />
                <span className="cs--wxd-infra-item__label">Catalogs</span>
                <span className="cs--wxd-infra-item__value">3</span>
              </div>
              <div className="cs--wxd-infra-item">
                <span className="cs--wxd-infra-item__dot cs--wxd-infra-item__dot--pink" />
                <span className="cs--wxd-infra-item__label">Storage</span>
                <span className="cs--wxd-infra-item__value">3</span>
              </div>
              <div className="cs--wxd-infra-item">
                <span className="cs--wxd-infra-item__dot cs--wxd-infra-item__dot--teal" />
                <span className="cs--wxd-infra-item__label">Data sources</span>
                <span className="cs--wxd-infra-item__value">0</span>
              </div>
            </div>
            <a href="#" className="cs--wxd-panel__footer-link">
              Go to infrastructure manager <ArrowRight size={16} />
            </a>
          </Tile>
        </Column>

        {/* Recent tables */}
        <Column sm={4} md={4} lg={4}>
          <Tile className="cs--wxd-panel">
            <p className="cs--wxd-panel__title">
              Recent tables <span className="cs--wxd-panel__count">0</span>
            </p>
            <div className="cs--wxd-empty-state">
              <DataTable size={48} className="cs--wxd-empty-state__icon" />
              <p className="cs--wxd-empty-state__title">No recent tables.</p>
              <p className="cs--wxd-empty-state__body">
                Use the data manager to explore and curate tables across
                catalogs.
              </p>
            </div>
          </Tile>
        </Column>

        {/* Recent ingestion jobs */}
        <Column sm={4} md={4} lg={4}>
          <Tile className="cs--wxd-panel">
            <p className="cs--wxd-panel__title">
              Recent ingestion jobs{' '}
              <span className="cs--wxd-panel__count">1</span>
            </p>
            <div className="cs--wxd-job">
              <div className="cs--wxd-job__header">
                <span className="cs--wxd-job__name">
                  Job ingestion-1769022962464
                </span>
                <Tag type="green" size="sm">
                  FINISHED
                </Tag>
              </div>
              <dl className="cs--wxd-job__meta">
                <dt>Created at</dt>
                <dd>Jan 21, 2026 1:16:40 PM</dd>
                <dt>Source</dt>
                <dd>s3://solis-demo-useast/wxd-local...</dd>
                <dt>Target</dt>
                <dd>iceberg_data.test-solix.customer</dd>
              </dl>
            </div>
            <a href="#" className="cs--wxd-panel__footer-link">
              View more ingestion jobs <ArrowRight size={16} />
            </a>
          </Tile>
        </Column>
      </Grid>

      {/* Second row — worksheets + recent queries */}
      <Grid className="cs--wxd-panels cs--wxd-panels--no-top-gap">
        {/* Saved worksheets */}
        <Column sm={4} md={8} lg={8}>
          <Tile className="cs--wxd-panel">
            <p className="cs--wxd-panel__title">
              Saved worksheets <span className="cs--wxd-panel__count">0</span>
            </p>
            <div className="cs--wxd-empty-state">
              <DataTable size={48} className="cs--wxd-empty-state__icon" />
              <p className="cs--wxd-empty-state__title">
                No saved worksheets yet.
              </p>
              <p className="cs--wxd-empty-state__body">
                Save worksheets you create in the query workspace for easier
                reuse.
              </p>
            </div>
            <a href="#" className="cs--wxd-panel__footer-link">
              Go to query workspace <ArrowRight size={16} />
            </a>
          </Tile>
        </Column>

        {/* Recent queries */}
        <Column sm={4} md={8} lg={8}>
          <Tile className="cs--wxd-panel">
            <p className="cs--wxd-panel__title">
              Recent queries <span className="cs--wxd-panel__count">0</span>
            </p>
            <div className="cs--wxd-empty-state">
              <DataTable size={48} className="cs--wxd-empty-state__icon" />
              <p className="cs--wxd-empty-state__title">No recent queries.</p>
              <p className="cs--wxd-empty-state__body">
                Audit current and past queries by engine via the query history.
              </p>
            </div>
            <a href="#" className="cs--wxd-panel__footer-link">
              Go to query history <ArrowRight size={16} />
            </a>
          </Tile>
        </Column>
      </Grid>
    </PageLayout>
  );
};

export default Welcome;
