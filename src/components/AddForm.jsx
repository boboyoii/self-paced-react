import { useState } from 'react';
import ModalButton from './ModalButton';

function AddForm({ onSubmitRestaurant }) {
  const [category, setCategory] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const restaurant = {
      id: Date.now(),
      name: name,
      description: description,
      category: category,
    };

    onSubmitRestaurant(restaurant);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-item form-item--required">
        <label htmlFor="category" className="text-caption">
          카테고리
        </label>
        <select
          name="category"
          id="category"
          onChange={(e) => {
            setCategory(e.target.value);
          }}
          required
        >
          <option value="">선택해 주세요</option>
          <option value="한식">한식</option>
          <option value="중식">중식</option>
          <option value="일식">일식</option>
          <option value="양식">양식</option>
          <option value="아시안">아시안</option>
          <option value="기타">기타</option>
        </select>
      </div>

      <div className="form-item form-item--required">
        <label htmlFor="name" className="text-caption">
          이름
        </label>
        <input
          type="text"
          name="name"
          id="name"
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="form-item">
        <label htmlFor="description" className="text-caption">
          설명
        </label>
        <textarea
          name="description"
          id="description"
          cols="30"
          rows="5"
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <span className="help-text text-caption">
          메뉴 등 추가 정보를 입력해 주세요.
        </span>
      </div>

      <ModalButton label={'추가하기'} />
    </form>
  );
}

export default AddForm;
