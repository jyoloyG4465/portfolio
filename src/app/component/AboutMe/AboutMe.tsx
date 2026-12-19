import styles from "./AboutMe.module.scss";
import { asset } from "@/lib/asset";

export default function AboutMe() {
  return (
    <aside className={styles.sidebar}>
      <img src={asset("/logo-grad.png")} className={styles.image} />
      <div className={styles.name}>Yamada Riki</div>
      <div className={styles.bio}>
        <div className={styles.section}>
          <div className={styles.heading}>
            ・事業会社・SIerでITエンジニアを経験
          </div>
          <div>
            事業会社では、VBAを用いたツール開発や加入者管理・基幹業務パッケージシステムへの移行プロジェクトのPLなどを経験
          </div>
          <div>
            現在は主にTypeScript（Angular）、Python（Django）、SQLを用いたWebアプリケーション開発やコードレビューを担当
          </div>
          <div>
            サブリーダーとして5名体制のチームでタスク管理・技術フォローも担当
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.heading}>・資格で継続的な学習を実践</div>
          <div>
            情報処理安全確保支援士をはじめとする情報処理技術者資格やAWS認定11冠など、
            スキルの裏付けとなる資格も多数取得
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.heading}>・個人開発に挑戦</div>
          個人開発ではインフラ構築にも取り組んでおり、フルスタックな技術領域に対応
        </div>
      </div>
    </aside>
  );
}
