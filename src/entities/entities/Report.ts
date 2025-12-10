import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { AiResult } from "./AiResult";
import { Patient } from "./Patient";
import { Radiologist } from "./Radiologist";

@Index("report_pkey", ["reportid"], { unique: true })
@Entity("report", { schema: "public" })
export class Report {
  @PrimaryGeneratedColumn({ type: "integer", name: "reportid" })
  reportid: number;

  @Column("text", { name: "ecg_report", nullable: true })
  ecgReport: string | null;

  @Column("text", { name: "bloodtest_report", nullable: true })
  bloodtestReport: string | null;

  @Column("text", { name: "additional_files", nullable: true })
  additionalFiles: string | null;

  @Column("text", { name: "comments", nullable: true })
  comments: string | null;

  @Column("character varying", {
    name: "uploadstatus",
    nullable: true,
    length: 20,
    default: () => "'Uploaded'",
  })
  uploadstatus: string | null;

  @Column("timestamp without time zone", {
    name: "uploadedat",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  uploadedat: Date | null;

  @OneToOne(() => AiResult, (aiResult) => aiResult.report)
  aiResult: AiResult;

  @ManyToOne(() => Patient, (patient) => patient.reports, {
    onDelete: "CASCADE",
  })
  @JoinColumn([{ name: "patientid", referencedColumnName: "patientid" }])
  patient: Patient;

  @ManyToOne(() => Radiologist, (radiologist) => radiologist.reports, {
    onDelete: "SET NULL",
  })
  @JoinColumn([
    { name: "radiologistid", referencedColumnName: "radiologistid" },
  ])
  radiologist: Radiologist;
}
