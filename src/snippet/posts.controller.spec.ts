import { Test, TestingModule } from '@nestjs/testing';
import { PostsController } from './snippet.controller';
import { CreateSnippetDto } from './types';

describe('PostsController', () => {
  let controller: PostsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PostsController],
    }).compile();

    controller = module.get<PostsController>(PostsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('publishPost', () => {
    it('should publish a post and return it with an id', async () => {
      const createPostDto: CreateSnippetDto = {
        title: 'Test Post',
        content: 'This is a test post content',
        author: 'Test Author',
        tags: ['test', 'jest'],
      };

      const result = await controller.publishPost(createPostDto);

      expect(result).toEqual({
        id: 1,
        title: 'Test Post',
        content: 'This is a test post content',
        author: 'Test Author',
        tags: ['test', 'jest'],
      });
    });

    it('should log the post data when publishing', async () => {
      const createPostDto: CreateSnippetDto = {
        title: 'Another Test Post',
        content: 'Another test content',
        author: 'Another Author',
        tags: ['test'],
      };

      // Spy on console.log to verify it's called
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

      await controller.publishPost(createPostDto);

      expect(consoleSpy).toHaveBeenCalledWith(
        'Publishing post:',
        createPostDto,
      );

      consoleSpy.mockRestore();
    });
  });

  describe('getUsersPosts', () => {
    it('should return user posts', () => {
      const result = controller.getUsersPosts('testuser');

      expect(result).toEqual([
        { id: 1, title: 'post1' },
        { id: 2, title: 'post2' },
      ]);
    });
  });
});
