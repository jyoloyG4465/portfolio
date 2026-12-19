"use client";

import { useEffect } from "react";
import { useToc } from "../context/TocContext";
import styles from "./HomePage.module.scss";
import ProductCard from "./components/ProductCard";

const headings = [
  { id: "career", title: "職務経歴" },
  { id: "skills", title: "スキルセット" },
  { id: "products", title: "自主開発プロダクト" },
  { id: "certifications", title: "資格・語学" },
  { id: "closing", title: "おわりに" },
];

export default function HomePage() {
  const { setHeadings } = useToc();

  useEffect(() => {
    setHeadings(headings);
  }, []);

  return (
    <div className="page-container">
      <div className="page-section" id="career">
        <div className="section-title">職務経歴</div>

        <div className={styles.subTitle}>
          インフラ系事業会社（2021年4月〜2023年4月）
        </div>
        <ul className={styles.list}>
          <li>
            グループ会社に出向し、
            <strong>
              加入者管理・基幹業務パッケージシステムへの移行プロジェクトのPL
            </strong>
            として上流工程に従事
          </li>
          <li>要件整理・ベンダーコントロール・勉強会の運営など対応</li>
          <li>VBAによる業務アプリ開発、ヘルプデスク業務も担当</li>
        </ul>

        <div className={styles.subTitle}>
          Web領域を主軸とする日系SIer（2023年5月〜現在）
        </div>
        <ul className={styles.list}>
          <li>
            クライアント企業が提供する
            <strong>
              エンタープライズ向けデータ活用ソフトウェアのエンハンス開発・保守
            </strong>
            を担当し、50件以上の機能開発・改善、300件以上の不具合修正を実施
          </li>
          <li>
            主にTypeScript/Angular・Python/Django
            を使用し、要件整理・設計・実装・テスト・コードレビューを一貫して担当
          </li>
          <li>
            AIエージェント機能改善、MCP関連機能、認証・認可機能、外部サービスとのデータ連携APIなど技術的難易度の高い機能の開発に従事
          </li>
          <li>
            サブリーダーとして5名体制のチームでタスク管理・会議ファシリテート・技術フォローを担当
          </li>
        </ul>
      </div>

      <div className="page-section" id="skills">
        <div className="section-title">スキルセット</div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>分野</th>
              <th>技術・ツール</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>フロントエンド</td>
              <td>TypeScript（Angular, Next.js）, Javascript, HTML, SCSS</td>
            </tr>
            <tr>
              <td>バックエンド</td>
              <td>Python（Django）, Java, Go</td>
            </tr>
            <tr>
              <td>インフラ</td>
              <td>Linux, Docker, Keycloak, AWS</td>
            </tr>
            <tr>
              <td>その他</td>
              <td>
                OpenAPI, MCP, OAuth, VBA, Access, Git, GitHub, Swagger, Jira,
                Jenkins, Confluence, GitHub Actions, Scrapbox, Agile
              </td>
            </tr>
            <tr>
              <td>DB</td>
              <td>SQL, PostgreSQL, DuckDB</td>
            </tr>
            <tr>
              <td>AIツール</td>
              <td>Claude Code</td>
            </tr>
          </tbody>
        </table>
        ※Next.jsやGitHub
        Actions、AWSなど一部技術については、自主開発や個人学習での使用経験が中心です。
      </div>
      <div className="page-section" id="certifications">
        <div className="section-title">資格・語学</div>
        <ul className={styles.certificationList}>
          <li>基本情報技術者</li>
          <li>応用情報技術者</li>
          <li>情報処理安全確保支援士</li>
          <li>AWS Certified Cloud Practitioner</li>
          <li>AWS Certified AI Practitioner</li>
          <li>AWS Certified Solutions Architect - Associate</li>
          <li>AWS Certified Developer - Associate</li>
          <li>AWS Certified SysOps Administrator - Associate</li>
          <li>AWS Certified Data Engineer - Associate</li>
          <li>AWS Certified Machine Learning Engineer - Associate</li>
          <li>AWS Certified Solutions Architect - Professional</li>
          <li>AWS Certified DevOps Engineer - Professional</li>
          <li>AWS Certified Generative AI Developer - Professional</li>
          <li>AWS Certified Security - Specialty</li>
          <li>Linux Professional Institute Certification（LPIC）レベル1</li>
          <li>Linux Professional Institute Certification（LPIC）レベル2</li>
          <li>G検定</li>
          <li>TOEIC Listening & Reading Test 820点</li>
          <li>日商簿記検定 2級</li>
        </ul>
      </div>

      <div className="page-section" id="products">
        <div className="section-title">自主開発プロダクト</div>
        <div className={styles.cardGrid}>
          <ProductCard
            title="視聴履歴分析"
            description="youtubeの閲覧履歴を手動で取り込んで、グラフで可視化します"
            url="/history-view-tools"
          />
          <ProductCard
            title="日数計算"
            description="特定日からの経過日数や期間や、指定した日付からN日後の日付を自動計算します"
            url="/date-calculation"
          />
          <ProductCard
            title="AIチャット履歴分析"
            description="YouTube閲覧履歴をAWSで分析し、AIチャットで質問できます"
            url="/ai-chat-analysis"
          />
        </div>
      </div>

      <div className="page-section" id="closing">
        <div className="section-title">おわりに</div>
        <p className={styles.paragraph}>
          ご覧いただきありがとうございます。GitHubもぜひご覧ください！
          <a
            href="https://github.com/jyoloyG4465"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://github.com/jyoloyG4465
          </a>
        </p>
      </div>
    </div>
  );
}
