import { Test, TestingModule } from '@nestjs/testing';
import { SnippetsController } from './snippet.controller';
import { SnippetService } from './snippet.service';
import { CreateSnippetDto, UpdateSnippetDto } from './dto';
import { NotFoundException } from '@nestjs/common';

describe('SnippetsController', () => {
  let controller: SnippetsController;
  let service: SnippetService;

  const mockSnippet = {
    id: 'snippet-1',
    createdAt: new Date('2025-01-01'),
    title: 'Test Snippet',
    content: 'This is test content',
    tags: ['test', 'jest'],
    authorId: 'user-1',
    author: {
      id: 'user-1',
      email: 'test@example.com',
      firstName: 'Test',
      lastName: 'User',
      isActive: true,
      createdAt: new Date('2025-01-01'),
    },
    reviewers: [],
  };

  const mockSnippets = [
    mockSnippet,
    {
      ...mockSnippet,
      id: 'snippet-2',
      title: 'Another Snippet',
    },
  ];

  const mockSnippetService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    findByUser: jest.fn(),
    createSnippet: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    searchByTags: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SnippetsController],
      providers: [
        {
          provide: SnippetService,
          useValue: mockSnippetService,
        },
      ],
    }).compile();

    controller = module.get<SnippetsController>(SnippetsController);
    service = module.get<SnippetService>(SnippetService);

    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of snippets', async () => {
      mockSnippetService.findAll.mockResolvedValue(mockSnippets);

      const result = await controller.findAll();

      expect(result).toEqual(mockSnippets);
      expect(service.findAll).toHaveBeenCalledTimes(1);
    });

    it('should return an empty array when no snippets exist', async () => {
      mockSnippetService.findAll.mockResolvedValue([]);

      const result = await controller.findAll();

      expect(result).toEqual([]);
      expect(service.findAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('findOne', () => {
    it('should return a single snippet by id', async () => {
      mockSnippetService.findOne.mockResolvedValue(mockSnippet);

      const result = await controller.findOne('snippet-1');

      expect(result).toEqual(mockSnippet);
      expect(service.findOne).toHaveBeenCalledWith('snippet-1');
      expect(service.findOne).toHaveBeenCalledTimes(1);
    });

    it('should throw NotFoundException when snippet does not exist', async () => {
      mockSnippetService.findOne.mockRejectedValue(
        new NotFoundException('Snippet with ID snippet-999 not found'),
      );

      await expect(controller.findOne('snippet-999')).rejects.toThrow(
        NotFoundException,
      );
      expect(service.findOne).toHaveBeenCalledWith('snippet-999');
    });
  });

  describe('getUsersSnippets', () => {
    it('should return all snippets for a specific user', async () => {
      mockSnippetService.findByUser.mockResolvedValue(mockSnippets);

      const result = await controller.getUsersSnippets('user-1');

      expect(result).toEqual(mockSnippets);
      expect(service.findByUser).toHaveBeenCalledWith('user-1');
      expect(service.findByUser).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when user has no snippets', async () => {
      mockSnippetService.findByUser.mockResolvedValue([]);

      const result = await controller.getUsersSnippets('user-2');

      expect(result).toEqual([]);
      expect(service.findByUser).toHaveBeenCalledWith('user-2');
    });
  });

  describe('searchByTags', () => {
    it('should search snippets by tags', async () => {
      mockSnippetService.searchByTags.mockResolvedValue(mockSnippets);

      const result = await controller.searchByTags('test,jest');

      expect(result).toEqual(mockSnippets);
      expect(service.searchByTags).toHaveBeenCalledWith(['test', 'jest']);
      expect(service.searchByTags).toHaveBeenCalledTimes(1);
    });

    it('should handle tags with extra spaces', async () => {
      mockSnippetService.searchByTags.mockResolvedValue(mockSnippets);

      await controller.searchByTags('test , jest , typescript');

      expect(service.searchByTags).toHaveBeenCalledWith([
        'test',
        'jest',
        'typescript',
      ]);
    });

    it('should handle single tag', async () => {
      mockSnippetService.searchByTags.mockResolvedValue([mockSnippet]);

      await controller.searchByTags('test');

      expect(service.searchByTags).toHaveBeenCalledWith(['test']);
    });
  });

  describe('create', () => {
    it('should create a new snippet', async () => {
      const createDto: CreateSnippetDto = {
        title: 'New Snippet',
        content: 'New content',
        tags: ['new', 'test'],
        authorId: 'user-1',
      };

      mockSnippetService.createSnippet.mockResolvedValue({
        ...mockSnippet,
        ...createDto,
      });

      const result = await controller.create(createDto);

      expect(result.title).toEqual(createDto.title);
      expect(result.content).toEqual(createDto.content);
      expect(service.createSnippet).toHaveBeenCalledWith(createDto);
      expect(service.createSnippet).toHaveBeenCalledTimes(1);
    });

    it('should create a snippet with reviewers', async () => {
      const createDto: CreateSnippetDto = {
        title: 'Reviewed Snippet',
        content: 'Content to review',
        tags: ['review'],
        authorId: 'user-1',
        reviewerIds: ['user-2', 'user-3'],
      };

      mockSnippetService.createSnippet.mockResolvedValue({
        ...mockSnippet,
        ...createDto,
        reviewers: [
          { id: 'user-2', email: 'reviewer1@example.com' },
          { id: 'user-3', email: 'reviewer2@example.com' },
        ],
      });

      const result = await controller.create(createDto);

      expect(result.reviewers).toHaveLength(2);
      expect(service.createSnippet).toHaveBeenCalledWith(createDto);
    });
  });

  describe('update', () => {
    it('should update an existing snippet', async () => {
      const updateDto: UpdateSnippetDto = {
        title: 'Updated Title',
        content: 'Updated content',
      };

      const updatedSnippet = {
        ...mockSnippet,
        ...updateDto,
      };

      mockSnippetService.update.mockResolvedValue(updatedSnippet);

      const result = await controller.update('snippet-1', updateDto);

      expect(result.title).toEqual(updateDto.title);
      expect(result.content).toEqual(updateDto.content);
      expect(service.update).toHaveBeenCalledWith('snippet-1', updateDto);
      expect(service.update).toHaveBeenCalledTimes(1);
    });

    it('should update snippet tags', async () => {
      const updateDto: UpdateSnippetDto = {
        tags: ['updated', 'tags'],
      };

      mockSnippetService.update.mockResolvedValue({
        ...mockSnippet,
        tags: updateDto.tags,
      });

      const result = await controller.update('snippet-1', updateDto);

      expect(result.tags).toEqual(updateDto.tags);
      expect(service.update).toHaveBeenCalledWith('snippet-1', updateDto);
    });

    it('should throw NotFoundException when updating non-existent snippet', async () => {
      const updateDto: UpdateSnippetDto = {
        title: 'Updated Title',
      };

      mockSnippetService.update.mockRejectedValue(
        new NotFoundException('Snippet with ID snippet-999 not found'),
      );

      await expect(controller.update('snippet-999', updateDto)).rejects.toThrow(
        NotFoundException,
      );
      expect(service.update).toHaveBeenCalledWith('snippet-999', updateDto);
    });
  });

  describe('delete', () => {
    it('should delete a snippet', async () => {
      mockSnippetService.delete.mockResolvedValue(mockSnippet);

      const result = await controller.delete('snippet-1');

      expect(result).toEqual(mockSnippet);
      expect(service.delete).toHaveBeenCalledWith('snippet-1');
      expect(service.delete).toHaveBeenCalledTimes(1);
    });

    it('should throw NotFoundException when deleting non-existent snippet', async () => {
      mockSnippetService.delete.mockRejectedValue(
        new NotFoundException('Snippet with ID snippet-999 not found'),
      );

      await expect(controller.delete('snippet-999')).rejects.toThrow(
        NotFoundException,
      );
      expect(service.delete).toHaveBeenCalledWith('snippet-999');
    });
  });
});
