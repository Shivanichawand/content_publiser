class PublicationsController < ApplicationController
  def index
    render json: @current_user.publications
  end

  def show
    pub = @current_user.publications.find(params[:id])
    render json: pub
  end

  def create
    pub = @current_user.publications.new(pub_params)
    if pub.save
      render json: pub, status: :created
    else
      render json: { errors: pub.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    pub = @current_user.publications.find(params[:id])
    if pub.update(pub_params)
      render json: pub
    else
      render json: { errors: pub.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def public_view
  	pubs = Publication.where(status: "published")
  	render json: pubs
  end


  def destroy
    pub = @current_user.publications.find(params[:id])
    pub.destroy
    render json: { message: "Deleted" }, status: :ok
  end

  private
  def pub_params
    params.permit(:title, :content, :status)
  end
end
