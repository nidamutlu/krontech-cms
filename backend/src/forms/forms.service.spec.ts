import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException } from '@nestjs/common';
import { FormsService } from './forms.service';
import { FormSubmission } from './form-submission.entity';
import { AuditService } from '../audit/audit.service';

describe('FormsService', () => {
  let service: FormsService;
  const store: FormSubmission[] = [];

  const repoMock = {
    create: (v: Partial<FormSubmission>) => v as FormSubmission,
    save: jest.fn(async (v: FormSubmission) => {
      const row = { ...v, id: 'id-1', createdAt: new Date('2026-01-01') };
      store.push(row);
      return row;
    }),
    find: jest.fn(async () => store),
  };
  const auditMock = { record: jest.fn(async () => undefined) };

  beforeEach(async () => {
    store.length = 0;
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FormsService,
        { provide: getRepositoryToken(FormSubmission), useValue: repoMock },
        { provide: AuditService, useValue: auditMock },
      ],
    }).compile();
    service = module.get(FormsService);
  });

  it('discards silently when honeypot is filled', async () => {
    const res = await service.submit(
      {
        formType: 'contact',
        name: 'Spam Bot',
        email: 'bot@spam.com',
        kvkkConsent: true,
        website: 'http://spam',
      },
      '1.2.3.4',
    );
    expect(res.id).toBe('discarded');
    expect(repoMock.save).not.toHaveBeenCalled();
  });

  it('rejects when KVKK consent is missing', async () => {
    await expect(
      service.submit(
        {
          formType: 'contact',
          name: 'No Consent',
          email: 'a@b.c',
          kvkkConsent: false,
        },
        '1.2.3.4',
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('persists a valid submission and writes an audit record', async () => {
    const res = await service.submit(
      {
        formType: 'demo',
        name: 'Real User',
        email: 'real@user.com',
        kvkkConsent: true,
      },
      '9.9.9.9',
    );
    expect(res.ok).toBe(true);
    expect(auditMock.record).toHaveBeenCalled();
  });

  it('exports submissions as CSV with a header row and escaping', async () => {
    await service.submit(
      {
        formType: 'contact',
        name: 'Comma, Name',
        email: 'c@d.e',
        message: 'line1\nline2',
        kvkkConsent: true,
      },
      '1.1.1.1',
    );
    const csv = await service.exportCsv();
    const lines = csv.split('\n');
    expect(lines[0]).toContain('formType');
    expect(csv).toContain('"Comma, Name"');
    expect(csv).toContain('"line1\nline2"');
  });
});
