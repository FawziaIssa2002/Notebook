import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const noteSchema = new Schema({
  content: {
    type: String,
    required: true
  },
  check: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

export default mongoose.model('Note', noteSchema);
