const Note = require('../models/Note');

const resolvers = {
  Query: {
    getNotes: async (_, { filter = {} }) => {
      try {
        const query = {};

        if (filter.category && filter.category !== 'All') {
          query.category = filter.category;
        }

        if (typeof filter.isPinned === 'boolean') {
          query.isPinned = filter.isPinned;
        }

        if (typeof filter.isArchived === 'boolean') {
          query.isArchived = filter.isArchived;
        } else {
          // By default only show non-archived notes unless explicitly requested
          query.isArchived = false;
        }

        if (filter.tag) {
          query.tags = filter.tag;
        }

        if (filter.search && filter.search.trim() !== '') {
          const searchRegex = new RegExp(filter.search.trim(), 'i');
          query.$or = [
            { title: { $regex: searchRegex } },
            { content: { $regex: searchRegex } },
            { tags: { $regex: searchRegex } },
          ];
        }

        const notes = await Note.find(query).sort({ isPinned: -1, updatedAt: -1 });
        return notes;
      } catch (error) {
        console.error('Error in getNotes resolver:', error);
        throw new Error('Failed to fetch notes');
      }
    },

    getNoteById: async (_, { id }) => {
      try {
        const note = await Note.findById(id);
        if (!note) {
          throw new Error('Note not found');
        }
        return note;
      } catch (error) {
        console.error('Error in getNoteById resolver:', error);
        throw new Error('Failed to fetch note');
      }
    },

    getNoteStats: async () => {
      try {
        const totalNotes = await Note.countDocuments({ isArchived: false });
        const pinnedNotes = await Note.countDocuments({ isPinned: true, isArchived: false });
        const archivedNotes = await Note.countDocuments({ isArchived: true });

        const categoryAggregation = await Note.aggregate([
          { $match: { isArchived: false } },
          { $group: { _id: '$category', count: { $sum: 1 } } },
          { $project: { category: '$_id', count: 1, _id: 0 } },
          { $sort: { count: -1 } },
        ]);

        const colorAggregation = await Note.aggregate([
          { $match: { isArchived: false } },
          { $group: { _id: '$colorTheme', count: { $sum: 1 } } },
          { $project: { colorTheme: '$_id', count: 1, _id: 0 } },
          { $sort: { count: -1 } },
        ]);

        return {
          totalNotes,
          pinnedNotes,
          archivedNotes,
          categoryBreakdown: categoryAggregation,
          colorBreakdown: colorAggregation,
        };
      } catch (error) {
        console.error('Error in getNoteStats resolver:', error);
        throw new Error('Failed to compute note statistics');
      }
    },
  },

  Mutation: {
    createNote: async (_, { input }) => {
      try {
        const newNote = new Note({
          title: input.title,
          content: input.content,
          category: input.category || 'Ideas',
          colorTheme: input.colorTheme || 'Sunset Glow',
          isPinned: input.isPinned || false,
          tags: input.tags || [],
          position: input.position || {
            x: Math.floor(Math.random() * 400) + 50,
            y: Math.floor(Math.random() * 300) + 50,
          },
        });

        const savedNote = await newNote.save();
        return savedNote;
      } catch (error) {
        console.error('Error in createNote resolver:', error);
        throw new Error(`Failed to create note: ${error.message}`);
      }
    },

    updateNote: async (_, { id, input }) => {
      try {
        const updatedNote = await Note.findByIdAndUpdate(
          id,
          { $set: input },
          { new: true, runValidators: true }
        );

        if (!updatedNote) {
          throw new Error('Note not found');
        }

        return updatedNote;
      } catch (error) {
        console.error('Error in updateNote resolver:', error);
        throw new Error(`Failed to update note: ${error.message}`);
      }
    },

    deleteNote: async (_, { id }) => {
      try {
        const result = await Note.findByIdAndDelete(id);
        return Boolean(result);
      } catch (error) {
        console.error('Error in deleteNote resolver:', error);
        throw new Error('Failed to delete note');
      }
    },

    togglePin: async (_, { id }) => {
      try {
        const note = await Note.findById(id);
        if (!note) {
          throw new Error('Note not found');
        }

        note.isPinned = !note.isPinned;
        await note.save();
        return note;
      } catch (error) {
        console.error('Error in togglePin resolver:', error);
        throw new Error('Failed to toggle pin');
      }
    },

    updateNotePosition: async (_, { id, position }) => {
      try {
        const updatedNote = await Note.findByIdAndUpdate(
          id,
          { $set: { position } },
          { new: true }
        );
        if (!updatedNote) {
          throw new Error('Note not found');
        }
        return updatedNote;
      } catch (error) {
        console.error('Error in updateNotePosition resolver:', error);
        throw new Error('Failed to update note position');
      }
    },

    batchDeleteNotes: async (_, { ids }) => {
      try {
        await Note.deleteMany({ _id: { $in: ids } });
        return true;
      } catch (error) {
        console.error('Error in batchDeleteNotes resolver:', error);
        throw new Error('Failed to batch delete notes');
      }
    },

    importNotes: async (_, { notes }) => {
      try {
        const createdNotes = await Note.insertMany(
          notes.map((n, idx) => ({
            title: n.title,
            content: n.content,
            category: n.category || 'Ideas',
            colorTheme: n.colorTheme || 'Sunset Glow',
            isPinned: n.isPinned || false,
            tags: n.tags || [],
            position: n.position || {
              x: (idx % 3) * 320 + 80,
              y: Math.floor(idx / 3) * 260 + 80,
            },
          }))
        );
        return createdNotes;
      } catch (error) {
        console.error('Error in importNotes resolver:', error);
        throw new Error('Failed to import notes');
      }
    },
  },

  Note: {
    id: (parent) => parent._id.toString(),
    createdAt: (parent) => (parent.createdAt ? parent.createdAt.toISOString() : new Date().toISOString()),
    updatedAt: (parent) => (parent.updatedAt ? parent.updatedAt.toISOString() : new Date().toISOString()),
  },
};

module.exports = resolvers;
