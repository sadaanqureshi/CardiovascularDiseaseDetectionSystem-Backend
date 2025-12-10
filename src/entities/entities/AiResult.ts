import {
  Column,
  Entity,
  Index,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Report } from "./Report";

@Index("ai_result_reportid_key", ["reportid"], { unique: true })
@Index("ai_result_pkey", ["resultid"], { unique: true })
@Entity("ai_result", { schema: "public" })
export class AiResult {
  @PrimaryGeneratedColumn({ type: "integer", name: "resultid" })
  resultid: number;

  @Column("integer", { name: "reportid", unique: true })
  reportid: number;

  @Column("numeric", {
    name: "riskpercentage",
    nullable: true,
    precision: 5,
    scale: 2,
  })
  riskpercentage: string | null;

  @Column("character varying", {
    name: "classification",
    nullable: true,
    length: 20,
  })
  classification: string | null;

  @Column("text", { name: "keyparameters", nullable: true })
  keyparameters: string | null;

  @Column("text", { name: "remarks", nullable: true })
  remarks: string | null;

  @Column("timestamp without time zone", {
    name: "processedat",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  processedat: Date | null;

  @OneToOne(() => Report, (report) => report.aiResult, { onDelete: "CASCADE" })
  @JoinColumn([{ name: "reportid", referencedColumnName: "reportid" }])
  report: Report;
}
